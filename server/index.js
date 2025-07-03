import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

// Route imports
import wordsRoute from "./routes/wordsRoute.js";
import authRoutes from './routes/authRoutes.js';
import matchRoutes from './routes/matchRoutes.js';
import judgeRoutes from './routes/judgeRoutes.js';
import typingRoutes from './routes/typingRoutes.js';

dotenv.config();
const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/judge', judgeRoutes);
app.use('/api/typing', typingRoutes);
app.use('/api', wordsRoute);

// Create HTTP Server
const server = http.createServer(app);

// Setup Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const typingUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // === CODING ROOM EVENTS ===
  socket.on("join-room", ({ roomId, user }) => {
    socket.join(roomId);
    console.log(`${user} joined room ${roomId}`);
  });

  socket.on("code-change", ({ roomId, code }) => {
    socket.to(roomId).emit("code-change", code);
  });

  socket.on("chat-message", ({ roomId, message }) => {
    console.log(`💬 Message from ${message.sender}: ${message.text} in ${roomId}`);
    io.to(roomId).emit("chat-message", message); // Sends to ALL in room
  });

  // === TYPING ROOM EVENTS ===
  socket.on("typing-progress", ({ roomId, userId, rpm }) => {
    if (!typingUsers[roomId]) typingUsers[roomId] = {};
    typingUsers[roomId][userId] = { ...(typingUsers[roomId][userId] || {}), rpm };
    socket.to(roomId).emit("opponent-rpm", { userId, rpm });
  });

  socket.on("typing-finished", ({ roomId, userId, finalRpm }) => {
    if (!typingUsers[roomId]) typingUsers[roomId] = {};
    typingUsers[roomId][userId] = {
      ...(typingUsers[roomId][userId] || {}),
      rpm: finalRpm,
      finished: true,
    };

    const allFinished = Object.values(typingUsers[roomId]).filter(u => u.finished);
    if (allFinished.length >= 2) {
      const entries = Object.entries(typingUsers[roomId]);
      const winner = entries.reduce((max, curr) =>
        curr[1].rpm > max[1].rpm ? curr : max
      );

      io.to(roomId).emit("typing-result", {
        winnerId: winner[0],
        winnerRpm: winner[1].rpm,
        players: entries.map(([id, data]) => ({ id, rpm: data.rpm })),
      });

      delete typingUsers[roomId];
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start Server
const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));