const io = require('socket.io');
module.exports = (http) => {
  const socketIo = io(http, {
    cors: {
      origin: "http://localhost:4200",
      methods: ["GET", "POST"]
    }
  });
  socketIo.on('connection', (socket) => {
    console.log('A user connected');
    socket.on('message', (msg) => {
      socketIo.emit('message', msg);
    });
    socket.on('disconnect', () => {
      console.log('A user disconnected');
    });
  });
};