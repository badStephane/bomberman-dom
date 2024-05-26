import { VElement } from "../framework/VElement.js";
// import { Timer } from "../utils/util.js";

export class ChatRoom extends VElement {
  constructor(props) {
    super("div", { id: "chat" }, [
      new VElement("div", { class: "chat-container" }, [
        new VElement("div", { class: "messages", id: "messages" }, []),
        new VElement("div", { class: "input-container" }, [
          new VElement(
            "input",
            {
              type: "text",
              id: "messageInput",
              placeholder: "Type your message...",
            },
            []
          ),
          new VElement("button", { onClick: props.onSendMessage }, "Send"),
        ]),
      ]),
        new VElement("div", { class: "timer-container" }, [
        // new VElement(
        //     "span",
        //     { class: "timer-display", id: "timerDisplay" },
        //     "20"
        // ),
      ]),
    ]);
  }

  displayMessages(messages) {
    const messagesContainer = document.getElementById("messages");
    messagesContainer.innerHTML = '';
    for (let message of messages){
        console.log("message to display",message)
        const messageElement = new VElement("div", { class: "message" }, [
          new VElement("span", {}, `${message?.player?.avatar}`),
          new VElement("span", {}, `${message?.player?.nickname}: ${message.content}`),
        ]).render();
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }
}
