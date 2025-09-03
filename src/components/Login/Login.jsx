import { RoomInput } from "./Login.styled";
import { LoginButton, LoginWrapper, UsernameInput } from "./Login.styled";
import { trimString } from "../../utils/helpers/trimString";
import { useSocket } from "../../hooks/useSocket";

export default function Login({
  usernameInput,
  setUsernameInput,
  currentRoom,
  setCurrentRoom,
}) {
  const { sendJsonMessage } = useSocket();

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
