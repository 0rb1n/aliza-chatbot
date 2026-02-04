const express = require('express');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Store conversation history
let conversationHistory = [];

// Simple AI response generator (can be replaced with OpenAI API)
async function generateAIResponse(userMessage) {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey || apiKey === 'your_api_key_here') {
    // Fallback responses without API key
    return getFallbackResponse(userMessage);
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          ...conversationHistory,
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('API Error:', error.message);
    return getFallbackResponse(userMessage);
  }
}

// Fallback responses when no API key is provided
function getFallbackResponse(userMessage) {
  const responses = {
    'hello': 'Hello! I\'m Aliza, your AI chatbot. How can I help you today?',
    'hi': 'Hi there! I\'m Aliza. What can I do for you?',
    'how are you': 'I\'m doing great, thanks for asking! How are you doing?',
    'what is your name': 'I\'m Aliza, your friendly AI chatbot!',
    'help': 'I can help you with various questions and topics. Just ask me anything!',
    'thanks': 'You\'re welcome! Happy to help.',
    'bye': 'Goodbye! Feel free to come back anytime.',
  };

  const lowerMessage = userMessage.toLowerCase();
  for (const [key, value] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return value;
    }
  }

  return 'That\'s an interesting question! I\'m Aliza, an AI chatbot. To give you better responses, please set up your OpenAI API key in the .env file.';
}

// Chat endpoint
app.post('/api/chat', (req, res) => {
  try {
    console.log('Received chat request:', req.body);
    const { message } = req.body;

    if (!message || message.trim() === '') {
      console.log('Empty message');
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    console.log('Processing message:', message);

    // Add user message to history
    conversationHistory.push({ role: 'user', content: message });

    // Generate AI response using OpenAI
    generateOpenAIResponse(message)
      .then(aiResponse => {
        // Add AI response to history
        conversationHistory.push({ role: 'assistant', content: aiResponse });

        // Keep only last 20 messages to manage memory
        if (conversationHistory.length > 40) {
          conversationHistory = conversationHistory.slice(-40);
        }

        console.log('Sending response:', aiResponse);
        res.json({ response: aiResponse });
      })
      .catch(error => {
        console.error('API Error:', error.message);
        const fallbackResponse = getFallbackResponse(message);
        conversationHistory.push({ role: 'assistant', content: fallbackResponse });
        res.json({ response: fallbackResponse });
      });
  } catch (error) {
    console.error('Chat error:', error.message, error.stack);
    res.status(500).json({ error: 'Failed to generate response', details: error.message });
  }
});

// Generate response using OpenAI API
async function generateOpenAIResponse(userMessage) {
  if (!OPENAI_API_KEY) {
    return getFallbackResponse(userMessage);
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          ...conversationHistory.slice(-10),
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.choices && response.data.choices[0]) {
      return response.data.choices[0].message.content;
    }
    return getFallbackResponse(userMessage);
  } catch (error) {
    console.error('OpenAI API Error:', error.response?.status, error.message);
    return getFallbackResponse(userMessage);
  }
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Server error occurred' });
});

// Clear conversation history
app.post('/api/reset', (req, res) => {
  conversationHistory = [];
  res.json({ message: 'Conversation cleared' });
});

// Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Aliza chatbot running at http://localhost:${PORT}`);
  console.log('To use OpenAI API, add your API key to .env file');
});
