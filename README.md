# Aliza - AI Chatbot

A modern, interactive AI chatbot named Aliza built with Node.js and Express.

## Features

- 💬 Real-time chat interface
- 🎨 Modern, responsive UI
- 🔌 OpenAI API integration (optional)
- 📝 Conversation history management
- ⚡ Fast and lightweight
- 🎯 Fallback responses when API is not available

## Project Structure

```
aliza-chatbot/
├── public/
│   ├── index.html      # Frontend HTML
│   ├── style.css       # Styling
│   └── script.js       # Frontend JavaScript
├── server.js           # Express server
├── package.json        # Project dependencies
├── .env.example        # Environment variables template
└── README.md           # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the project directory:
```bash
cd aliza-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up OpenAI API key:
   - Copy the example env file:
   ```bash
   cp .env.example .env
   ```
   - Get your API key from [OpenAI](https://platform.openai.com/)
   - Open `.env` and replace the placeholder with your actual key:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

## Running the Chatbot

### Development Mode
```bash
npm run dev
```
(Requires nodemon installed)

### Production Mode
```bash
npm start
```

The chatbot will be available at `http://localhost:3000`

## Configuration

Edit the `.env` file (created from `.env.example`) to customize:
- `OPENAI_API_KEY` - Your OpenAI API key
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## API Endpoints

### POST /api/chat
Send a message to the chatbot.

**Request:**
```json
{
  "message": "Hello, how are you?"
}
```

**Response:**
```json
{
  "response": "I'm doing great, thanks for asking!"
}
```

### POST /api/reset
Clear conversation history.

## How It Works

1. **Without API Key**: Aliza uses hardcoded fallback responses for basic interactions
2. **With API Key**: Aliza uses OpenAI's GPT-3.5-turbo model for more intelligent responses
3. **Conversation Memory**: Maintains last 20 messages for context-aware responses

## Customization

### Adding Custom Responses
Edit the `getFallbackResponse()` function in `server.js` to add custom responses.

### Changing the AI Model
In `server.js`, modify the `model` parameter in the OpenAI API call:
```javascript
model: 'gpt-4'  // or other models
```

### Styling
Customize the appearance by editing `public/style.css`.

## Troubleshooting

- **Port already in use**: Change `PORT` in `.env` to a different number
- **API key errors**: Ensure your OpenAI API key is valid and has sufficient credits
- **CORS errors**: The server is configured to serve the frontend directly

## Future Enhancements

- User authentication
- Persistent chat history
- Multiple language support
- Custom training data
- Integration with other AI services

## License

MIT

## Author

[Aryan Gupta](https://github.com/0rb1n)
