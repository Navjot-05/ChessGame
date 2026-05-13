// get from the documentation of the socketio
const socket = io();//this will give the req to the backend automatically without any consent and this will popup the message i wrote in io.on 

socket.emit("Something");//this code is for frontend to backend
socket.on("churan paapdi",()=>{
    console.log("Chrn ppdi recieved");//this will be recieved when every time new user gets opened 
})