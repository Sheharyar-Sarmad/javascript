const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

let players = {};
let turn = "X";

io.on("connection", socket => {
  console.log("Connected:", socket.id);

  // Assign role
  const role = Object.values(players).includes("X") ? "O" : "X";
  players[socket.id] = role;

  socket.emit("role", role);
  io.emit("status", `Player ${role} joined`);

  socket.on("move", data => {
    if (data.player !== turn) return;

    turn = turn === "X" ? "O" : "X";
    socket.broadcast.emit("move", data);
  });

  socket.on("disconnect", () => {
    delete players[socket.id];
    turn = "X";
    io.emit("reset");
    io.emit("status", "Player disconnected");
  });
});

server.listen(3000, () =>
  console.log("✅ Server running: http://localhost:3000")
);
