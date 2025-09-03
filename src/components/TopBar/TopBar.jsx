import { ReadyState } from "react-use-websocket";

import { useSocket } from "../../hooks/useSocket.js";

import { LogoutButton, TopBarContainer } from "./TopBar.styled.js";

export default function TopBar({
  setUsername,
  username,
  currentRoom,
  setCurrentRoom,
}) {
  const { sendJsonMessage, readyState } = useSocket();

  function handleClick() {
    sendJsonMessage({
      type: "leaveRoom",
      payload: { user: username, room: currentRoom },
    });
    setUsername("");
    setCurrentRoom("");
  }

  const connectionStatus = {
    [ReadyState.CONNECTING]: "Connecting",
    [ReadyState.OPEN]: "Open",
    [ReadyState.CLOSING]: "Closing",
    [ReadyState.CLOSED]: "Closed",
    [ReadyState.UNINSTANTIATED]: "Uninstantiated",
  }[readyState];

  return (
    <TopBarContainer>
      <p>Connection: {connectionStatus}</p>
      <LogoutButton onClick={handleClick}>Logout</LogoutButton>
    </TopBarContainer>
  );
}
