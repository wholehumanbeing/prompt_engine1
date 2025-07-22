/**
 * background.js
 * Service Worker for the PromptForge Chrome Extension.
 */

const API_BASE_URL = "http://localhost:3000/api"
const chrome = window.chrome // Declare the chrome variable

const getToken = async () => {
  const { token } = await chrome.storage.local.get("token")
  return token || null
}

const setToken = async (token) => {
  await chrome.storage.local.set({ token })
}

const clearUserSession = async () => {
  await chrome.storage.local.remove(["token", "projects", "prompts", "workflows", "user"])
}

const apiClient = {
  async _request(endpoint, options, requiresAuth = true) {
    const url = `${API_BASE_URL}${endpoint}`
    const headers = new Headers(options.headers || {})
    headers.append("Content-Type", "application/json")

    if (requiresAuth) {
      const token = await getToken()
      if (!token) {
        throw new Error("Authentication required, but no token is available.")
      }
      headers.append("Authorization", `Bearer ${token}`)
    }

    const response = await fetch(url, { ...options, headers })
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: "Failed to parse error response." }))
      const errorMessage = errorData.message || `API request failed with status ${response.status}`
      console.error(`API Error on ${endpoint}:`, errorMessage, errorData)
      throw new Error(errorMessage)
    }

    if (response.status === 204) {
      return null
    }

    return response.json()
  },

  login: (email, password) =>
    apiClient._request(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      },
      false,
    ),

  fetchProjects: () => apiClient._request("/projects", { method: "GET" }),
  fetchWorkflows: () => apiClient._request("/workflows", { method: "GET" }),
}

chrome.runtime.onInstalled.addListener(async (details) => {
  console.log("PromptForge extension installed or updated.", details)
  if (details.reason === "install") {
    await chrome.storage.local.set({
      token: null,
      projects: [],
      prompts: [],
      workflows: [],
    })
  }
})

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  ;(async () => {
    try {
      switch (message.type) {
        case "USER_LOGIN": {
          const { email, password } = message.payload
          const { token } = await apiClient.login(email, password)
          await setToken(token)
          await syncAllData()
          sendResponse({ success: true })
          break
        }
        case "USER_LOGOUT": {
          await clearUserSession()
          sendResponse({ success: true })
          break
        }
        case "GET_SESSION": {
          const token = await getToken()
          const { user } = await chrome.storage.local.get("user")
          sendResponse({
            isAuthenticated: !!token,
            user: user || null,
          })
          break
        }
        case "INJECT_PROMPT_IN_TAB": {
          const { promptContent } = message.payload
          const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
          if (tab && tab.id) {
            chrome.tabs.sendMessage(tab.id, {
              type: "INJECT_PROMPT",
              data: { content: promptContent },
            })
            sendResponse({ success: true })
          } else {
            throw new Error("No active tab found to inject prompt.")
          }
          break
        }
        default:
          console.warn("Unknown message type received:", message.type)
          sendResponse({ success: false, error: "Unknown message type" })
      }
    } catch (error) {
      console.error(`Error handling message type ${message.type}:`, error)
      sendResponse({ success: false, error: error.message })
    }
  })()

  return true
})

async function syncAllData() {
  console.log("Syncing all user data from API...")
  try {
    const token = await getToken()
    if (!token) {
      console.warn("Sync failed: User is not authenticated.")
      await clearUserSession()
      return {}
    }

    const [projects, workflows] = await Promise.all([apiClient.fetchProjects(), apiClient.fetchWorkflows()])

    const prompts = projects
    const decodedToken = JSON.parse(atob(token.split(".")[1]))
    const user = { id: decodedToken.userId, email: decodedToken.email }

    const dataToCache = { projects, prompts, workflows, user }
    await chrome.storage.local.set(dataToCache)
    console.log("Sync complete. Data cached in local storage.")
    return dataToCache
  } catch (error) {
    console.error("Failed to sync data:", error)
    if (error.message.includes("401") || error.message.toLowerCase().includes("authentication")) {
      await clearUserSession()
    }
    throw error
  }
}
