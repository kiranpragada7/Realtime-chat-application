const { createServer } = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const httpServer = createServer();

// CORS configuration for Render
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? [process.env.CLIENT_URL, process.env.RENDER_EXTERNAL_URL]
    : "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
};

const io = new Server(httpServer, {
  cors: corsOptions
});

const users = new Map();
const messages = [];

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('user_join', (userData) => {
    users.set(socket.id, {
      id: socket.id,
      username: userData.username,
      avatar: userData.avatar,
      joinedAt: new Date()
    });

    // Send existing messages to new user
    socket.emit('message_history', messages);

    // Send updated users list to everyone
    io.emit('users_update', Array.from(users.values()));

    // Notify others about new user
    socket.broadcast.emit('user_joined', {
      username: userData.username,
      timestamp: new Date()
    });
  });

  socket.on('send_message', (messageData) => {
    const user = users.get(socket.id);
    if (!user) return;

    const message = {
      id: Date.now() + Math.random(),
      username: user.username,
      avatar: user.avatar,
      text: messageData.text,
      timestamp: new Date(),
      userId: socket.id
    };

    messages.push(message);

    // Keep only last 100 messages
    if (messages.length > 100) {
      messages.shift();
    }

    io.emit('new_message', message);
  });

  socket.on('typing_start', () => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('user_typing', {
        username: user.username,
        isTyping: true
      });
    }
  });

  socket.on('typing_stop', () => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('user_typing', {
        username: user.username,
        isTyping: false
      });
    }
  });

  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      
      // Notify others about user leaving
      socket.broadcast.emit('user_left', {
        username: user.username,
        timestamp: new Date()
      });

      // Send updated users list
      io.emit('users_update', Array.from(users.values()));
    }
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.NODE_ENV === 'production' 
  ? process.env.CLIENT_URL || 'https://your-app-name.herokuapp.com'
  : 'http://localhost:3000';
    origin: CLIENT_URL,
httpServer.listen(PORT, () => {
  console.log(`Socket.io server running on port ${PORT}`);
});