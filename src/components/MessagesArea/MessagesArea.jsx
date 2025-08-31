import Message from "../Message/Message";
import NewMessageArea from "../NewMessageArea/NewMessageArea";
import SystemMessage from "../SystemMessage/SystemMessage";
import {
  MessagesList,
  MessagesWrapper,
} from "./MessagesArea.styled";

export default function MessagesArea({ history }) {
  return (
    <MessagesWrapper>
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
        })}
      </MessagesList>

      <NewMessageArea />
    </MessagesWrapper>
  );
}
