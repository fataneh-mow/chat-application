const express = require('express')
const http = require('http')
const { Server } = require('socket.io')

const app = express() 

const server = http.createServer(app) // a server with http protocol
const io = new Server(server, { // attach socket to the serever
    cors: { // browser security rule
        origin: "*" // acceptiong from any origin, front port
    }
})

io.on("connection", (socket) => { // behaviour of the scoket as it is connected or disconnected, io = input/output
    console.log("socket connected");

    // sending the chat event of a client to all connected sockets and servers: this. 
    // basiclly means if we also have 5 connected devices all of them can have the message sent by one of them
    socket.on("chat", chat => {
        io.emit("chat", chat)
    })

    socket.on("disconnect", () => {
        console.log("socket disconnected")
    })
})

server.listen(3001, () => { // this is http server, listenig to port 3001
    console.log("running on 3001 port")
})
