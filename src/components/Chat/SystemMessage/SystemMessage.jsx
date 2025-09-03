import { SystemMessageContainer } from "./SystemMessage.styled.js";

export default function SystemMessage({ message }) {
  return <SystemMessageContainer>System: {message}</SystemMessageContainer>;
}
