const express = require('express');
const socket = require('socket.io');
const http = require('http');
const {Chess} = require('chess.js');
const path = require("path");
const { title } = require('process');


const app = express();


const server = http.createServer(app);
const io = socket(server);//this io constant has all the possible functionalities that socketio has

const chess = new Chess();
let players = {};
let currentPlayer = "w";


app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,'public')));

app.get("/",(req, res)=>{
    res.render("index",{title:"Chess: The Mind Maze"});
})

io.on("connection",(uniqueSocket)=>{//the code written here will decide who will get the message
    console.log("Connected");//this i'm talking about at chessgame.js file















    //For Notes
    // uniqueSocket.on("Something",()=>{
    //     // console.log("Something Recieved");
    //     io.emit("churan paapdi");
        
    // });
    // uniqueSocket.on("disconnect",()=>{
    //     console.log("Disconnected");
        
    // })





    
    
    
    
    
    
    
    
    if(!players.white){
        players.white = uniqueSocket.id;
        uniqueSocket.emit("playerRole", "w");//sending to that specific user
    }else if(!players.black){
        players.black = uniqueSocket.id;
        uniqueSocket.emit("playerRole", "b");//sending to that specific user's browser
    }
    else{
        uniqueSocket.emit("spectatorRole");
    }
    
    uniqueSocket.on("disconnect", ()=>{
        if(uniqueSocket.id ===players.white){
            delete players.white;
        }else if(uniqueSocket.id === players.black){
            delete players.black;
        }
    })
    uniqueSocket.on("move", (move)=>{// to handle whether the move is valid or not
        try{
            // below two lines of code is to prevent excess turn and prevent invalid things to move in chess
            if(chess.turn() === 'w' && uniqueSocket.id !==players.white) return;
            if(chess.turn() === 'b' && uniqueSocket.id !==players.black) return;

            const result = chess.move(move);
            if(result){
                currentPlayer = chess.turn();
                io.emit("move",move);//sending move to the backend
                io.emit("boardState", chess.fen())//this chess.fen will give the board state that is after a move is made (for example 1Amoved to 2B )
            }else{
                console.log("invalid Move : ",move);
                uniqueSocket.emit("Invalid Move",move);
            }
        }

        catch(err){
            console.log(err);
            uniqueSocket.emit("Invalid Move : ", move);
        }
    })
});
    
    
    
    
    
    
    
    


server.listen(3000,()=>{
    console.log("http://localhost:3000");
})