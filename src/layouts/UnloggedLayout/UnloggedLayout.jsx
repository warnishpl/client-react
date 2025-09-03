import { useState } from "react";

import { useSocket } from "../../hooks/useSocket.js";

import { trimString } from "../../utils/helpers/trimString.js";

import {
  LoginButton,
  LoginWrapper,
  UsernameInput,
  RoomInput,
} from "./UnloggedLayout.styled.js";
import { useLobby } from "../../hooks/useLobby.js";

export default function UnloggedLayout() {
  const ws = useSocket();
  const { sendJsonMessage } = ws;
  const { currentRoom, setCurrentRoom } = useLobby(ws);

  const [usernameInput, setUsernameInput] = useState("");

  function handleUsernameInputChange(event) {
    setUsernameInput(event.target.value);
  }
  function handleRoomInputChange(event) {
    setCurrentRoom(event.target.value);
  }

  function handleLogin() {
    const cleanName = trimString(usernameInput);
    sendJsonMessage({
      type: "joinRoom",
      payload: { user: cleanName, room: currentRoom },
    });
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleLogin();
    }
  }

  return (
    <LoginWrapper>
      Wpisz nick:
      <UsernameInput
        type="text"
        placeholder="Your name"
        onChange={handleUsernameInputChange}
        value={usernameInput}
        onKeyDown={handleKeyDown}
      />
      <RoomInput
        type="text"
        placeholder="Room name"
        onChange={handleRoomInputChange}
        value={currentRoom}
        onKeyDown={handleKeyDown}
      />
      <LoginButton
        type="submit"
        onClick={handleLogin}
        // disabled={readyState !== ReadyState.OPEN}
      >
        Zaloguj
      </LoginButton>
    </LoginWrapper>
  );
}
