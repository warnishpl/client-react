import { useState } from "react";
import {
  NewMessageAreaContainer,
  NewMessageInput,
  SendButton,
} from "./NewMessageArea.styled.jsx";
import { useWebSocketHook } from "../../../hooks/useWebSocketHook.jsx";
import { useRef } from "react";

export default function NewMessageArea() {
  const { sendJsonMessage } = useWebSocketHook();

  const [newMessage, setNewMessage] = useState("");

  function handleInputChange(event) {
    setNewMessage(event.target.value);
  }

  const inputRef = useRef(null);

  function handleSendMessage() {
    const value = inputRef.current.value.trim();
    if (!value) return;

    sendJsonMessage({
      type: "message",
      payload: { text: newMessage },
    });
    setNewMessage("");
    inputRef.current.focus();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  }

  return (
    <NewMessageAreaContainer>
      <NewMessageInput
        value={newMessage}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        ref={inputRef}
      ></NewMessageInput>
      <SendButton onClick={handleSendMessage}>Send</SendButton>
    </NewMessageAreaContainer>
  );
}
