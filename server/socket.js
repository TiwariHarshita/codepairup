// server/socket.js
import { Server } from 'socket.io';

let io;

export const setupSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinRoom', ({ roomId, user }) => {
      socket.join(roomId);
      socket.to(roomId).emit('userJoined', user);
    });

    socket.on('sendMessage', ({ roomId, message }) => {
      io.to(roomId).emit('receiveMessage', message);
    });

    socket.on('codeChange', ({ roomId, code }) => {
      socket.to(roomId).emit('codeUpdate', code);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

export const getIO = () => io;