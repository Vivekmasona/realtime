import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let currentVideo = {
  id: "FkFvdukWpAI",  // default YT ID
  state: "paused",     // "playing" | "paused"
  time: 0,
};

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);
  socket.emit("init", currentVideo);

  socket.on("play", (data) => {
    currentVideo = { ...currentVideo, state: "playing", time: data.time };
    io.emit("play", currentVideo);
  });

  socket.on("pause", (data) => {
    currentVideo = { ...currentVideo, state: "paused", time: data.time };
    io.emit("pause", currentVideo);
  });

  socket.on("seek", (data) => {
    currentVideo = { ...currentVideo, time: data.time };
    io.emit("seek", currentVideo);
  });

  socket.on("changeVideo", (data) => {
    currentVideo = { id: data.id, state: "paused", time: 0 };
    io.emit("changeVideo", currentVideo);
  });
});

server.listen(3000, () => console.log("Server running on port 3000"));
