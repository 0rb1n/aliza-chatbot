const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/chat', (req, res) => {
  const message = req.body.message || 'no message';
  res.json({ response: 'Hello! I got your message: ' + message });
});

app.listen(3001, () => {
  console.log('Test server running on :3001');
});
