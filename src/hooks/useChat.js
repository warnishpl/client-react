import { useEffect, useState } from "react";

import { sendOwnMessage, isChatMessage } from "../api/chatApi.js";

export function useChat(
  { sendJsonMessage, lastJsonMessage },
  userId,
  currentRoom
) {
  const [history, setHistory] = useState([]);

  // obsługa wiadomości z serwera
  useEffect(() => {
    if (!lastJsonMessage || !isChatMessage(lastJsonMessage)) return;

    const { type, payload } = lastJsonMessage;

    switch (type) {
      case "message":
        console.log("Received message:", payload);
        setHistory((prev) => [
          ...prev,
          {
            ...payload,
            isOwn: payload.id === userId,
            type: "user-message",
          },
        ]);
        break;
      case "system":
        setHistory((prev) => [...prev, { ...payload, type: "system-message" }]);
        break;
      case "clearHistory":
        setHistory([]);
        break;
      default:
        break;
    }
  }, [lastJsonMessage, userId]);

  function sendChatMessage(text) {
    sendOwnMessage(sendJsonMessage, currentRoom, text, userId);
  }

  function clearChat() {
    setHistory([]);
  }

  return {
    history,
    sendChatMessage,
    clearChat,
  };
}
