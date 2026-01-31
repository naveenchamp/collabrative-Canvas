const express = require("express");
const app = express();

const http = require("http").createServer(app); 

const io = require("socket.io")(http, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);

  socket.on("drawing", (data) => {
    socket.broadcast.emit("drawing", data);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
  });
});

const PORT = process.env.YOUR_PORT||process.env.PORT || 5000;

http.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});
