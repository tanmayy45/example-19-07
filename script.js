const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

const REPLIES = [
  { keywords: ["hello", "hi", "hey"], response: "Hey! How can I help you today?" },
  { keywords: ["name"], response: "I'm just a simple demo chatbot running on plain JavaScript." },
  { keywords: ["bye", "goodbye"], response: "Goodbye! Have a great day." },
  { keywords: ["thanks", "thank you"], response: "You're welcome!" },
];

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  const p = document.createElement("p");
  p.textContent = text;
  message.appendChild(p);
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
