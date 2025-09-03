import { ReadyState } from "react-use-websocket";

import { LogoutButton, TopBarContainer } from "./TopBar.styled.js";
import { useLobbyContext } from "../../context/LobbyContext.jsx";

export default function TopBar() {
  const {
    lobby: { currentRoom, setCurrentRoom, username, setUsername },
    ws: { sendJsonMessage, readyState },
  } = useLobbyContext();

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
