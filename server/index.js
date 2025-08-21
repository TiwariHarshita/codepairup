// Final index.js (Backend - Express + Socket.IO)

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

// Routes
import authRoutes from './routes/authRoutes.js';
import matchRoutes from './routes/matchRoutes.js';
import judgeRoutes from './routes/judgeRoutes.js';
import typingRoutes, { sharedWordsMap } from './routes/typingRoutes.js';
import togetherRoute from './routes/togetherRoutes.js';
import wordsRoute from './routes/wordsRoute.js';
import userRoutes from './routes/userRoutes.js'
dotenv.config();
const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Attach io to req
app.use((req, res, next) => {
  req.io = io;
  next();
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB error:', err));

// REST API routes
app.use('/api/auth', authRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/match', togetherRoute);
app.use('/api/judge', judgeRoutes);
app.use('/api/typing', typingRoutes);
app.use('/api', wordsRoute);
app.use("/api/users", userRoutes);
const typingUsers = {}; // Optional


//  Socket.IO Events
io.on('connection', (socket) => {
  console.log('⚡ New client connected:', socket.id);

  // === Collaborative Room (Coding)
  socket.on('join-room', ({ roomId, user }) => {
    socket.join(roomId);
    console.log(`${user} joined collaborative room: ${roomId}`);
  });

  socket.on('code-change', ({ roomId, code }) => {
    socket.to(roomId).emit('code-change', code);
  });

  socket.on('chat-message', ({ roomId, message }) => {
    io.to(roomId).emit('chat-message', message);
  });

  // === Typing Room ===
   socket.on("join-typing-room", (roomId) => {
    socket.join(roomId);
    console.log(`👤 joined typing room: ${roomId}`);

    let attempts = 0;
    const maxAttempts = 10;

    const trySendWords = () => {
      const words = sharedWordsMap.get(roomId);
      if (words && words.length) {
        io.to(roomId).emit("shared-words", words);
        console.log(`✅ Shared words sent to room ${roomId}`);
      } else if (attempts < maxAttempts) {
        attempts++;
        setTimeout(trySendWords, 200);
      } else {
        console.warn(`❌ Failed to fetch words for room ${roomId}`);
      }
    };

    trySendWords();
  });

  socket.on("opponent-input", ({ roomId, input, currentIndex }) => {
    socket.to(roomId).emit("opponent-input", { input, currentIndex });
  });

  socket.on("typing-finished", ({ roomId, wpm }) => {
    socket.to(roomId).emit("opponent-wpm", wpm);
    socket.to(roomId).emit("opponent-finished");
  });

  socket.on("disconnecting", () => {
    const roomId = [...socket.rooms].find(r => r !== socket.id);
    if (roomId) {
      socket.to(roomId).emit("opponent-left");
      console.log(`❌ Disconnected and notified room: ${roomId}`);
    }
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});


const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));