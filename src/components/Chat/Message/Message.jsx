import { MessageTimeContainer, MessageContainer } from "./Message.styled.js";

export default function Message({ text, time, isOwn, user }) {
  return (
    <MessageContainer $isOwn={isOwn}>
      {user}: {text}
      <MessageTimeContainer>{time}</MessageTimeContainer>
    </MessageContainer>
  );
}
