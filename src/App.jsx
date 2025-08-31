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
import RoomsList from "./components/RoomsList/RoomsList.jsx";
import CanvasArea from "./components/CanvasArea/CanvasArea.jsx";
import MessagesArea from "./components/MessagesArea/MessagesArea.jsx";

export default function App() {
  const { sendJsonMessage, lastJsonMessage } = useWebSocketHook();

  const [username, setUsername] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const [currentRoom, setCurrentRoom] = useState("");
  const [roomsList, setRoomsList] = useState([]);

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
      case "roomsList":
        setRoomsList(payload.rooms);
        break;
      case "message":
        setHistory((prevHistory) => [
          ...prevHistory,
          {
            ...payload,
            isOwn: payload.user === username,
            type: "user-message",
          },
        ]);
        break;
      case "system":
        setHistory((prevHistory) => [
          ...prevHistory,
          { ...payload, type: "system-message" },
        ]);
        break;
      case "clearHistory":
        setHistory([]);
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

  function handleRoomChange(newRoom) {
    if (newRoom === currentRoom) return;
    const prevRoom = currentRoom;

    setCurrentRoom(newRoom);

    // jeśli użytkownik jest zalogowany — poinformuj serwer o opuszczeniu starego i dołączeniu nowego pokoju
    if (username) {
      sendJsonMessage({
        type: "leaveRoom",
        payload: { room: prevRoom },
      });

      sendJsonMessage({
        type: "joinRoom",
        payload: { user: username, room: newRoom },
      });
    }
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
              <UsersList users={users} username={username} />
              <RoomsList
                currentRoom={currentRoom}
                setCurrentRoom={handleRoomChange}
                username={username}
                rooms={roomsList}
              />
            </LeftSideWrapper>
            <RightSideWrapper>
              <CanvasArea />
              <MessagesArea history={history} />
            </RightSideWrapper>
          </ContentWrapper>
        </>
      )}
    </MainWrapper>
  );
}
