require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const Room = require("./src/models/Room");

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: CLIENT_ORIGIN,
  credentials: true
}));


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"));


app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/chat", require("./src/routes/chatRoutes"));


const server = http.createServer(app);


const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN,
    credentials: true
  }
});

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return result;

  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const [rawKey, ...rawValParts] = part.split("=");
    const key = rawKey && rawKey.trim();
    if (!key) continue;
    const value = rawValParts.join("=").trim();
    result[key] = decodeURIComponent(value);
  }
  return result;
}

io.use((socket, next) => {
  try {
    const cookieHeader = socket.handshake.headers && socket.handshake.headers.cookie;
    const cookies = parseCookies(cookieHeader);
    const token = cookies.token;
    if (!token) return next(new Error("Unauthorized"));

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return next(new Error("Forbidden"));
      socket.userId = decoded.id;
      next();
    });
  } catch (e) {
    next(new Error("Unauthorized"));
  }
});


io.on("connection", (socket) => {
  console.log("User connected:", socket.id);


  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    socket.currentRoomId = roomId;
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });


  socket.on("sendMessage", (data) => {

    io.to(data.roomId).emit("receiveMessage", data);
  });

  socket.on("disconnect", async () => {
    console.log("User disconnected:", socket.id);

    const userId = socket.userId;
    const roomId = socket.currentRoomId;

    if (!userId || !roomId) return;

    try {
      await Room.updateOne(
        { _id: roomId },
        { $pull: { users: userId } }
      );
    } catch (e) {
      console.error("Error removing user from room on disconnect:", e);
    }
  });
});


server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});