"use client";
import { useEffect, useState } from "react";

import { useSocket } from "./hooks/useSocket.js";

import UnloggedLayout from "./layouts/UnloggedLayout/UnloggedLayout.jsx";
import LoggedLayout from "./layouts/LoggedLayout/LoggedLayout.jsx";

import { MainWrapper } from "./App.styled.js";

export default function App() {
  const { lastJsonMessage } = useSocket();
  
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [users, setUsers] = useState([]);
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
        setUserId(payload.id);
        setCurrentRoom(payload.room);
        setError(null);
        break;
      case "usersList":
        setUsers(payload.users);
        break;
      case "roomsList":
        setRoomsList(payload.rooms);
        break;
      default:
        break;
    }
  }, [lastJsonMessage]);


  return (
    <MainWrapper>
      {!username ? (
        <>
          <UnloggedLayout
            usernameInput={usernameInput}
            setUsernameInput={setUsernameInput}
            currentRoom={currentRoom}
            setCurrentRoom={setCurrentRoom}
          />
          {error}
        </>
      ) : (
        <LoggedLayout
          currentRoom={currentRoom}
          setCurrentRoom={setCurrentRoom}
          username={username}
          setUsername={setUsername}
          users={users}
          roomsList={roomsList}
          userId={userId}
        />
      )}
    </MainWrapper>
  );
}
