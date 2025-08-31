"use client";
import {
  ContentWrapper,
  LeftSideWrapper,
  MainWrapper,
  RightSideWrapper,
} from "./App.styled.jsx";
import { useEffect, useState } from "react";
import { useWebSocketHook } from "./hooks/useWebSocketHook.jsx";
import Login from "./components/Login/Login.jsx";
import { trimString } from "./utils/helpers/trimString.js";
import TopBar from "./components/TopBar/TopBar.jsx";
import UsersList from "./components/UsersList/UsersList.jsx";

export default function App() {
  const { sendJsonMessage, lastJsonMessage } = useWebSocketHook();

  const [username, setUsername] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const [currentRoom, setCurrentRoom] = useState("");

  useEffect(() => {
    if (!lastJsonMessage) return;

    const msgType = lastJsonMessage.type;
    const payload = lastJsonMessage.payload;

    switch (msgType) {
      case "error":
        if (payload.text === "Missing username.") {
          setError(payload.text);
        }
        break;
      case "loginAck":
        if (!payload.ack) return;
        setUsername(payload.user);
        setCurrentRoom(payload.room);
        setError(null);
        break;
      case "usersList":
        setUsers(payload.users);
        break;
      default:
        break;
    }
  }, [lastJsonMessage]);

  function handleLogin() {
    const cleanName = trimString(usernameInput);
    sendJsonMessage({
      type: "joinRoom",
      payload: { user: cleanName, room: currentRoom },
    });
  }

  return (
    <MainWrapper>
      {!username ? (
        <>
          <Login
            handleLogin={handleLogin}
            usernameInput={usernameInput}
            setUsernameInput={setUsernameInput}
            currentRoom={currentRoom}
            setCurrentRoom={setCurrentRoom}
          />
          {error}
        </>
      ) : (
        <>
          <TopBar
            setUsername={setUsername}
            username={username}
            currentRoom={currentRoom}
            setCurrentRoom={setCurrentRoom}
          />
          <ContentWrapper>
            <LeftSideWrapper>
              <UsersList users={users} />
              {/* <RoomsList /> */}
            </LeftSideWrapper>
            <RightSideWrapper>
              {/* <CanvasArea /> */}
              {/* <MessagesArea /> */}
            </RightSideWrapper>
          </ContentWrapper>
        </>
      )}
    </MainWrapper>
  );
}
