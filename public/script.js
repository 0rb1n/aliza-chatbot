const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const resetBtn = document.getElementById('resetBtn');

// Send message on button click
sendBtn.addEventListener('click', sendMessage);

// Send message on Enter key
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

async function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  // Add user message to chat
  addMessage(message, 'user');
  userInput.value = '';
  userInput.focus();

  // Show loading indicator
  const loadingId = addLoadingMessage();

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error('Failed to get response');
    }

    const data = await response.json();

    // Remove loading message
    removeMessage(loadingId);

    // Add bot response
    addMessage(data.response, 'bot');
  } catch (error) {
    console.error('Error:', error);
    removeMessage(loadingId);
    addMessage('Sorry, I encountered an error. Please try again.', 'bot');
  }
}

function addMessage(text, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message`;
  messageDiv.id = `msg-${Date.now()}`;

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;

  const timestampDiv = document.createElement('span');
  timestampDiv.className = 'timestamp';
  timestampDiv.textContent = getTimeString();

  messageDiv.appendChild(contentDiv);
  messageDiv.appendChild(timestampDiv);

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return messageDiv.id;
}

function addLoadingMessage() {
  const messageDiv = document.createElement('div');
  messageDiv.className = 'message bot-message';
  messageDiv.id = `msg-${Date.now()}`;

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.innerHTML = '<div class="loading"></div><div class="loading"></div><div class="loading"></div>';

  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return messageDiv.id;
}

function removeMessage(id) {
  const element = document.getElementById(id);
  if (element) {
    element.remove();
  }
}

resetBtn.addEventListener('click', async () => {
  if (confirm('Are you sure you want to clear the chat?')) {
    try {
      await fetch('/api/reset', { method: 'POST' });
      chatMessages.innerHTML = '';
      addMessage('👋 Hello! I\'m Aliza, your AI chatbot. How can I help you today?', 'bot');
    } catch (error) {
      console.error('Error resetting chat:', error);
    }
  }
});

function getTimeString() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
