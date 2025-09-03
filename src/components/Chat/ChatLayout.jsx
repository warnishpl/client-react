import { useEffect, useRef } from "react";

import { useSocket } from "../../hooks/useSocket.js";
import { useChat } from "../../hooks/useChat.js";

import Message from "./Message/Message.jsx";
import NewMessageArea from "./NewMessageArea/NewMessageArea.jsx";
import SystemMessage from "./SystemMessage/SystemMessage.jsx";

import { MessagesList, ChatWrapper } from "./ChatLayout.styled.js";

export default function ChatLayout({ userId, currentRoom }) {
  const messagesEndRef = useRef(null);
  const ws = useSocket();
  const { history, sendChatMessage } = useChat(ws, userId, currentRoom);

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
