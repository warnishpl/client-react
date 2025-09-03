import Message from "./Message/Message";
import NewMessageArea from "./NewMessageArea/NewMessageArea";
import SystemMessage from "./SystemMessage/SystemMessage";
import { MessagesList, ChatWrapper } from "./ChatLayout.styled";
import { useEffect, useRef } from "react";
import { useWebSocketHook } from "../../hooks/useWebSocketHook";
import { useChat } from "../../hooks/useChat";

export default function ChatLayout({ userId, currentRoom }) {
  const messagesEndRef = useRef(null);
  const ws = useWebSocketHook();
  const { history, sendChatMessage } = useChat(
    ws,
    userId,
    currentRoom
  );

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  return (
    <ChatWrapper>
      <MessagesList>
        {history.map(({ time, text, user, isOwn, type }, index) => {
          switch (type) {
            case "user-message":
              return (
                <Message
                  key={index}
                  isOwn={isOwn}
                  time={time}
                  text={text}
                  user={user}
                />
              );
            case "system-message":
              return <SystemMessage key={index} message={text} />;
            default:
              break;
          }
          return null;
        })}
        <div ref={messagesEndRef}></div>
      </MessagesList>

      <NewMessageArea sendChatMessage={sendChatMessage} />
    </ChatWrapper>
  );
}
