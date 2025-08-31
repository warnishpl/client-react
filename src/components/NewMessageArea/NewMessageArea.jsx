import { useState } from "react";
import {
  NewMessageAreaContainer,
  NewMessageInput,
  SendButton,
} from "./NewMessageArea.styled";
import { useWebSocketHook } from "./../../hooks/useWebSocketHook.jsx";

export default function NewMessageArea() {
  const { sendJsonMessage } = useWebSocketHook();

  function handleSendMessage() {
    sendJsonMessage({
      type: "message",
      payload: { text: newMessage },
    });
    setNewMessage("");
  }

  const [newMessage, setNewMessage] = useState("");

  function handleInputChange(event) {
    setNewMessage(event.target.value);
  }

  return (
    <NewMessageAreaContainer>
      <NewMessageInput
        value={newMessage}
        onChange={handleInputChange}
      ></NewMessageInput>
      <SendButton onClick={handleSendMessage}>Send</SendButton>
    </NewMessageAreaContainer>
  );
}
