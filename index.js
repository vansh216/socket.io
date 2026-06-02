import express from 'express'
import http from "http"
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {Server } from "socket.io"

const __dirname =dirname(fileURLToPath(import.meta.url))

const app= express()

const server = http.createServer(app)
const io = new Server(server)




app.get("/",(req,res)=>{
        return res.send("all ok its good!!")
})

app.get('/file', (req,res)=>{
 res.sendFile(join(__dirname,'public/index.html'))
})
io.on('connection',(socket)=>{
    
    socket.on("msg",(msg)=>{
        
        io.emit("backendmsg",msg)
    })

})

server.listen(5000,()=> console.log("server started at port 5000"));