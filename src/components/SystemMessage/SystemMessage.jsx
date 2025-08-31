import { SystemMessageContainer } from "./SystemMessage.styled";

export default function SystemMessage({ message }) {
  return <SystemMessageContainer>System: {message}</SystemMessageContainer>;
}
