import { useState } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";

export function useSocket(initialUrl = "ws://localhost:8080") {
  const [socketUrl, setSocketUrl] = useState(initialUrl);

  const { sendJsonMessage, lastJsonMessage, readyState, getWebSocket } =
    useWebSocket(socketUrl, {
      shouldReconnect: () => true,
      share: true,
    });

  return {
    sendJsonMessage,
    lastJsonMessage,
    readyState,
    getWebSocket,
    setSocketUrl,
    ReadyState,
  };
}
