import { ReadyState } from "react-use-websocket";
import { LogoutButton, TopBarContainer } from "./TopBar.styled";
import { useWebSocketHook } from "../../hooks/useWebSocketHook";

export default function TopBar({
  setUsername,
  username,
  currentRoom,
  setCurrentRoom,
}) {
  const { sendJsonMessage, readyState } = useWebSocketHook();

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
