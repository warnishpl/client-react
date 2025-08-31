"use client";
import {
  ContentWrapper,
  LeftSideWrapper,
  MainWrapper,
  RightSideWrapper,
} from "./App.styled.jsx";
import { useState } from "react";
import { useWebSocketHook } from "./hooks/useWebSocketHook.jsx";


export default function App() {
  const [username, setUsername] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);

  const [currentRoom, setCurrentRoom] = useState("Room1");

  const { sendJsonMessage, lastJsonMessage } = useWebSocketHook();



  return (
    <MainWrapper>
      {!username ? (
        <>{/* <Login /> */}</>
      ) : (
        <>
          {/* <TopBar  /> */}
          <ContentWrapper>
            <LeftSideWrapper>
              {/* <UsersList /> */}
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
