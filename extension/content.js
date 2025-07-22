/**
 * content.js
 * Content script for the PromptForge Chrome Extension.
 */

;(() => {
  const PLATFORM_SELECTORS = {
    "chat.openai.com": 'textarea[id="prompt-textarea"]',
    "claude.ai": 'div.ProseMirror[contenteditable="true"]',
    "gemini.google.com": 'div.ql-editor[contenteditable="true"]',
  }

  function findActiveInputElement() {
    const hostname = window.location.hostname
    const selector = PLATFORM_SELECTORS[hostname]

    if (!selector) {
      console.log("PromptForge: No specific selector for this site. Falling back to a generic textarea search.")
      return document.querySelector('textarea:not([style*="display: none"])')
    }

    const element = document.querySelector(selector)

    if (element && (element.offsetWidth > 0 || element.offsetHeight > 0)) {
      return element
    }
    return null
  }

  function injectText(element, text) {
    if (!element) {
      console.error("PromptForge: Target input element not found for injection.")
      return
    }

    element.focus()

    if (element.tagName.toLowerCase() === "textarea" || element.tagName.toLowerCase() === "input") {
      element.value = text
    } else if (element.isContentEditable) {
      element.textContent = text
    }

    element.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }))
    element.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }))

    console.log("PromptForge: Prompt injected successfully.")
  }

  window.chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message || message.type !== "INJECT_PROMPT" || !message.data || !message.data.content) {
      return false
    }

    console.log("PromptForge: Received INJECT_PROMPT message.")

    try {
      const targetElement = findActiveInputElement()
      if (targetElement) {
        injectText(targetElement, message.data.content)
        sendResponse({ status: "success", message: "Prompt injected." })
      } else {
        console.error("PromptForge: Could not find a suitable input field on the page.")
        sendResponse({ status: "error", message: "No active input field found." })
      }
    } catch (error) {
      console.error("PromptForge: An error occurred during prompt injection:", error)
      sendResponse({ status: "error", message: error.message })
    }

    return true
  })

  setTimeout(() => {
    const inputElement = findActiveInputElement()
    if (inputElement) {
      // Future UI injection logic would go here
    }
  }, 1000)

  console.log("PromptForge: Content script loaded and ready.")
})()
