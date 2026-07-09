const text = document.getElementById("text");
const message = document.getElementById("message");
const send = document.getElementById("message-container");
const websocket = new WebSocket("https://websocket-test-fuv6.onrender.com");

let id;
let counter = 0;


const sendMessage = (e) => {
    e.preventDefault();
    const value = message.value;
    if (value) {
        websocket.send(value);
        message.value = "";
    }
};



websocket.onopen = () => {
    console.log("Connected to the server");
    send.addEventListener("submit", (e)=>{sendMessage(e)});
}

websocket.onmessage = (event) => {
    const received_messages = JSON.parse(event.data);
    if(counter == 0) {
        text.innerHTML = "";
        id = received_messages.id;
    } else{
        text.innerHTML = "";
        received_messages.forEach((msg) => {
            text.innerHTML += `
            <div class="message ${ msg.id == id ? "same" : "other" }">  
                <p class="${ msg.id == id ? "same" : "other" }">${msg.message}</p>
            </div>
            `;
        });
    }
    counter++;
    console.log(received_messages);

}