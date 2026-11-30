const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});




const onlineUsers = [];


const usersTyping = {};

io.on("connection", (socket) => {

  console.log("User connected ", socket.id);



  socket.on("message", (data) => {
    console.log("Message received: ", data);
    io.emit("message", data);
  });

  socket.on("typing", (name) => {
    socket.broadcast.emit("typing", name);
  });

  socket.on("logged", () => {
    io.emit('user_log', true)
  })

  socket.on("disconnect", () => {
    

    io.emit('user_log', false)
    console.log("User disconnected");
    if (usersTyping[socket.id]) {
      const username = usersTyping[socket.id];
      delete usersTyping[socket.id];
      socket.broadcast.emit("typing", username);
    }
  });

  // socket.on("new-user-add", (newUserId) => {
  //   if (!onlineUsers.some((user) => user.userId === newUserId)) {  // if user is not added before
  //     onlineUsers.push({ userId: newUserId, socketId: socket.id });
  //     console.log("new user is here!", onlineUsers);
  //   }
  //   // send all active users to new user
  //   io.emit("get-users", onlineUsers);
  // });

  // socket.on("disconnect", () => {
  //   onlineUsers = onlineUsers.filter((user) => user.socketId !== socket.id);
  //   console.log("user disconnected", onlineUsers);
  //   // send all online users to all users
  //   io.emit("get-users", onlineUsers);
  // });
  socket.on("offline", () => {
    // remove user from active users
    onlineUsers = onlineUsers.filter((user) => user.socketId !== socket.id);
    console.log("user is offline", onlineUsers);
    // send all online users to all users
    io.emit("get-users", onlineUsers);
  });
});

const port = 5000;
server.listen(port, () => console.log(`Server running on port ${port}`));
