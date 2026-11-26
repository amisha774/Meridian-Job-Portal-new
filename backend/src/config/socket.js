import { Server as SocketIOServer } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "./env.js";
let io = null;
function initSocket(httpServer) {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: true,
      credentials: true
    },
    path: "/socket.io"
  });
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || (socket.handshake.headers.authorization?.replace("Bearer ", "") ?? "");
    if (!token) {
      return next(new Error("Authentication required"));
    }
    try {
      const decoded = jwt.verify(token, env.jwtSecret);
      socket.data.userId = decoded.id;
      socket.data.role = decoded.role;
      return next();
    } catch {
      return next(new Error("Invalid token"));
    }
  });
  io.on("connection", (socket) => {
    const userId = socket.data.userId;
    if (userId) {
      socket.join(`user:${userId}`);
    }
    socket.on("disconnect", () => {
      if (userId) {
        socket.leave(`user:${userId}`);
      }
    });
  });
  return io;
}
function getIO() {
  return io;
}
function emitUserNotification(userId, payload) {
  if (!io) return;
  io.to(`user:${userId}`).emit("notification:new", payload);
}
export {
  emitUserNotification,
  getIO,
  initSocket
};
