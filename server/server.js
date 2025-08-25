const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.get('/', (req, res) => {
  res.send('Server is running on port 3001');
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.emit('message', '✅ Welcome! You are connected to the chat server.');

  socket.on('message', (msg) => {
    io.emit('message', msg);
    console.log('Message received:', msg);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
