import { LoginButton, LoginWrapper, UsernameInput } from "./Login.styled";

export default function Login({
  handleLogin,
  usernameInput,
  setUsernameInput,
}) {
  function handleInputChange(event) {
    setUsernameInput(event.target.value);
  }

  return (
    <LoginWrapper>
      Wpisz nick:
      <UsernameInput
        type="text"
        onChange={handleInputChange}
        value={usernameInput}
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
