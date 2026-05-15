import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(express.static("public"));
const httpServer = createServer(app);
const io = new Server(httpServer);

io.on("connection", (socket) => {
  console.log(`a user connected ${socket.id}`);
  socket.on("clientMessage", (msg) => {
    console.log("recieved message form client", msg);
    socket.broadcast.emit("message", `Server recieved your message: ${msg}`);
  });

  socket.emit(
    "message",
    "welcome to the socket.io server! hello from the server",
  );
  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

httpServer.listen(3000, () => {
  console.log("Listening on port 3000");
});
