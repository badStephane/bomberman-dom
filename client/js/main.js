import { Router } from "../framework/Router.js";
import { Store } from "../framework/Store.js";
import { ChatRoom } from "./chat_room.js";
import { RegisterForm } from "./register.js";
import { timerWait } from "../utils/util.js";


let playerWait= new timerWait()
let timer=20
let errorForm=''
let isConnected=false
let players=[]
let messages=[]
let isListening=true
let currentPlayer=''
const store = new Store({username:"", avatar:"",message:[],players:[]})
const router = new Router({
    "/": ()=>renderRegister(),
    "/chat": ()=>renderChat()
})
// if (window.location.pathname !== "/" || window.location.pathname !== "/chat") {
//     router.navigate("/")
// }

function renderRegister(){
    const register = new RegisterForm({
        onClick:()=>{
            const username = document.getElementById('name').value;
            const avatar = document.getElementById('avatar').value;
            store.updateState({username, avatar})
            router.navigate("/chat")
        }
    })
    document.getElementById('root').innerHTML = '';
    document.getElementById('root').appendChild(register.render());
}

function renderChat(){
    const {username, avatar} = store.getState()

    if(username && avatar){
        let player={
          nickname: username,
          emoji:avatar
        }
        if (isListening) {
          window.ws = new WebSocket(`ws://${window.location.hostname}:8080`);
          let ws= window.ws

          ws.addEventListener('open', () => {
            console.log('Connected to server',player);
            isListening=false
            ws.send(JSON.stringify({
                type: 'create-player',
                payload: player
              }))
          });
          ws.onmessage = function(event) {
            let data=JSON.parse(event.data)
            switch(data?.type) {
              case 'create-successfully':
                // code block
                isConnected=true
                messages=data?.payload?.messages|| []
                window.access=data?.payload?.id
                currentPlayer=data?.payload?.id
                document.getElementById('root').innerHTML = '';
                document.getElementById('root').appendChild(chatRoom.render());
                document.getElementById('chat').appendChild(playerWait.render())
                chatRoom.displayMessages(messages)
                break;
              case 'chat':
                // code block
                console.log('new message',data?.payload);
                messages=[...data?.payload?.messages] || []
                chatRoom.displayMessages(messages)
                break
              case 'new-player':
                // code block
                players=data?.payload?.players
                playerWait.roomWait(players)
                console.log('new player',players);
                break
              case 'timer':
                // code block
                timer=data?.payload?.timer
                document.querySelector("#timerDisplay").innerHTML=`${timer}`
                break;
              case 'ready-init-game':
                // code block
                let script=document.createElement('script')
                script.setAttribute('type','module') 
                script.setAttribute('src','/js/game/main.js') 
                document.querySelector('body').appendChild(script)

                let link=document.createElement('link')
                link.setAttribute('rel','stylesheet') 
                link.setAttribute('href','/css/game.css') 
                document.querySelector('head').appendChild(link)
                ws=null
                break;
                case "not-authorize":
                  errorForm=data?.payload
                  console.log(errorForm);
                  document.querySelector("#alert_message").innerHTML=errorForm
                  setTimeout(()=>{
                    router.navigate("/")
                  },2000)
                  isListening=true
                // code block
            }
          };
        }
      }else{
        errorForm='A name and a emoji is needed'
        document.querySelector("#alert_message").innerHTML=errorForm
        setTimeout(()=>{
            router.navigate("/")
        },2000)
        isListening=   true
      }
    const chatRoom = new ChatRoom({
        onSendMessage:()=>{
            console.log(username, avatar);
            const Input = document.getElementById("messageInput")
            const msg = Input.value
            sendMessage(msg)
            Input.value=""
        }
    })

    // document.getElementById('root').innerHTML = '';
    // document.getElementById('root').appendChild(chatRoom.render());
    
    // document.getElementById('chat').appendChild(timer.render())

    // init websocket...
    // const ws = new WebSocket(`ws://${config.websocket.hostname}:8080`)
    // ws.onopen=()=>{
    //     console.log("connection establish...")
    //     const join = "join"
    //     ws.send(JSON.stringify({ username, avatar}));
    //     window.ws=ws
    // }
    // ws.onmessage=(event)=>{
    //     const {username, avatar, message} = JSON.parse(event.data)
    //     if (!message){
    //         console.log(message)
    //         timer.roomWait(avatar, username)
    //         return
    //     }
    //     chatRoom.displayMessages(username, avatar, message)
    // }
    // ws.onclose=()=>{
    //     console.log("close ws...");
    // }
    function sendMessage(mes) {
        if( mes){
            let message={
                content: mes,
                userId:currentPlayer
            }
            console.log('message to send',message);
            ws.send(JSON.stringify({
                type: 'chat',
                payload: message
            }))
        }
     }
}

renderRegister()