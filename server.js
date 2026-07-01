const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;
const messagesFile = path.join(__dirname, 'data', 'messages.json');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const clientBuildPath = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
}
app.use(express.static(path.join(__dirname, 'public')));

function loadMessages() {
  try {
    const rawData = fs.readFileSync(messagesFile, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    return [];
  }
}

function saveMessages(messages) {
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
}

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all fields before sending your message.',
    });
  }

  const messages = loadMessages();
  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  };

  messages.push(newMessage);
  saveMessages(messages);

  console.log('Contact form submitted:', newMessage);

  return res.json({
    success: true,
    message: 'Thank you! Your message has been saved and will be reviewed soon.',
  });
});

app.get('/messages', (req, res) => {
  const messages = loadMessages();
  res.json({ success: true, messages });
});

app.get('/resume.txt', (req, res) => {
  res.sendFile(path.join(__dirname, 'resume.txt'));
});

app.get('/resume.pdf', (req, res) => {
  res.sendFile(path.join(__dirname, 'resume.pdf'));
});

app.get('*', (req, res) => {
  const reactIndex = path.join(clientBuildPath, 'index.html');
  const defaultIndex = path.join(__dirname, 'public', 'index.html');

  if (fs.existsSync(reactIndex)) {
    return res.sendFile(reactIndex);
  }

  return res.sendFile(defaultIndex);
});

const server = app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Try stopping the process using port ${port} or set PORT to another value.`);
    process.exit(1);
  }
  console.error(error);
  process.exit(1);
});
