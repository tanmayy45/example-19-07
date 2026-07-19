const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const themeToggle = document.getElementById("theme-toggle");
const clearChatButton = document.getElementById("clear-chat");

const THEME_KEY = "chatbot-theme";

const REPLIES = [
  { keywords: ["hello", "hi", "hey"], response: "Hey! How can I help you today?" },
  { keywords: ["name"], response: "I'm just a simple demo chatbot running on plain JavaScript." },
  { keywords: ["bye", "goodbye"], response: "Goodbye! Have a great day." },
  { keywords: ["thanks", "thank you"], response: "You're welcome!" },
];

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  const p = document.createElement("p");
  p.textContent = text;
  message.appendChild(p);

  const timestamp = document.createElement("span");
  timestamp.className = "timestamp";
  timestamp.textContent = formatTime(new Date());
  message.appendChild(timestamp);

  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return message;
}

function showTypingIndicator() {
  const typing = document.createElement("div");
  typing.className = "message bot typing";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return typing;
}

function getBotReply(userText) {
  const lower = userText.toLowerCase();
  const match = REPLIES.find((entry) =>
    entry.keywords.some((keyword) => lower.includes(keyword))
  );
  return match ? match.response : "That's interesting! Tell me more.";
}

function resetChat() {
  chatWindow.innerHTML = "";
  addMessage("Hi there! I'm a simple demo chatbot. Ask me something.", "bot");
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";

  const typingIndicator = showTypingIndicator();
  const delay = 500 + Math.random() * 500;

  setTimeout(() => {
    typingIndicator.remove();
    addMessage(getBotReply(text), "bot");
  }, delay);
});

clearChatButton.addEventListener("click", resetChat);

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

const savedTheme = localStorage.getItem(THEME_KEY);
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

resetChat();
