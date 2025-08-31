import { RoomInput } from "./Login.styled";
import { LoginButton, LoginWrapper, UsernameInput } from "./Login.styled";

export default function Login({
  handleLogin,
  usernameInput,
  setUsernameInput,
  currentRoom,
  setCurrentRoom,
}) {
  function handleUsernameInputChange(event) {
    setUsernameInput(event.target.value);
  }
  function handleRoomInputChange(event) {
    setCurrentRoom(event.target.value);
  }

  return (
    <LoginWrapper>
      Wpisz nick:
      <UsernameInput
        type="text"
        placeholder="Your name"
        onChange={handleUsernameInputChange}
        value={usernameInput}
      />
      <RoomInput
        type="text"
        placeholder="Room name"
        onChange={handleRoomInputChange}
        value={currentRoom}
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
