/**
 * popup.js
 * This script manages all user interactions within the PromptForge extension's popup window.
 */

const mockPrompts = [
  {
    id: "d9a8fbad-25c3-4e8c-9b5a-5d7d3b1f9c0e",
    title: "Summarize Text",
    content:
      "Please provide a concise summary of the following text, highlighting the key points and main arguments:\n\n{{text}}",
  },
  {
    id: "c1b9f2a4-7d3e-4f6a-8c1d-9e0f2b1d3a5b",
    title: "Blog Post Outline",
    content:
      "Generate a detailed outline for a blog post on the given topic. The outline should include an introduction, main points with sub-points, and a conclusion.\n\nTopic: {{topic}}",
  },
  {
    id: "a3e8c5b1-9d2f-4a7b-8c4d-1f6b8e9a2d7c",
    title: "Code Refactor Suggestion",
    content:
      "Act as a senior software engineer. Analyze the following code snippet and suggest improvements for readability, performance, and adherence to best practices. Provide a refactored version of the code with explanations for the changes.\n\n```{{language}}\n{{code}}\n```",
  },
  {
    id: "b5f7d1a9-3c8e-4b6a-9f2d-7e4c1a8b3d6f",
    title: "Product Description",
    content:
      "Write a compelling product description for the following item. Focus on the key features and benefits for the target audience.\n\nProduct Name: {{product_name}}\nTarget Audience: {{audience}}\nKey Features: {{features}}",
  },
  {
    id: "f8c2b4d6-1a7e-4b9c-8d5f-3a9b6c2d1e7f",
    title: "Question Generator",
    content:
      "Based on the text below, generate 5 insightful questions that would spark a meaningful discussion or test a deep understanding of the material:\n\n{{text}}",
  },
]

function renderPrompts(prompts, container) {
  container.innerHTML = ""
  if (!prompts || prompts.length === 0) {
    container.innerHTML = `<li class="prompt-item--empty">No prompts found.</li>`
    return
  }

  prompts.forEach((prompt) => {
    const promptElement = document.createElement("li")
    promptElement.className = "prompt-item"
    promptElement.textContent = prompt.title
    promptElement.dataset.content = prompt.content
    promptElement.title = `Click to inject: "${prompt.title}"`
    container.appendChild(promptElement)
  })
}

async function handlePromptClick(event) {
  const promptItem = event.target.closest(".prompt-item")
  if (!promptItem || !promptItem.dataset.content) {
    return
  }

  const promptContent = promptItem.dataset.content
  try {
    const [tab] = await window.chrome.tabs.query({ active: true, currentWindow: true })
    if (tab && tab.id) {
      window.chrome.tabs.sendMessage(tab.id, {
        type: "INJECT_PROMPT",
        data: {
          content: promptContent,
        },
      })
      window.close()
    } else {
      console.error("PromptForge: Could not find an active tab to inject the prompt.")
    }
  } catch (error) {
    console.error("PromptForge: Error sending prompt to content script.", error)
    const errorDisplay = document.getElementById("error-display")
    if (errorDisplay) {
      errorDisplay.textContent = "Failed to inject prompt. Please refresh the page and try again."
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const promptListContainer = document.getElementById("prompt-list")

  if (promptListContainer) {
    renderPrompts(mockPrompts, promptListContainer)
    promptListContainer.addEventListener("click", handlePromptClick)
  } else {
    console.error("PromptForge: Critical DOM element '#prompt-list' not found.")
  }
})
