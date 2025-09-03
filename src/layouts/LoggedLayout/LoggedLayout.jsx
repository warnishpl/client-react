import TopBar from "../../components/TopBar/TopBar.jsx";
import UsersList from "../../components/UsersList/UsersList.jsx";
import RoomsList from "../../components/RoomsList/RoomsList.jsx";
import ChatLayout from "../../components/Chat/ChatLayout.jsx";
import CanvasLayout from "../../components/Canvas/CanvasLayout.jsx";

import {
  ContentWrapper,
  LeftSideWrapper,
  RightSideWrapper,
} from "./LoggedLayout.styled.js";

export default function LoggedLayout({
  currentRoom,
  setCurrentRoom,
  username,
  setUsername,
  users,
  roomsList,
  userId,
}) {
  return (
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
            setCurrentRoom={setCurrentRoom}
            username={username}
            rooms={roomsList}
          />
        </LeftSideWrapper>
        <RightSideWrapper>
          <CanvasLayout currentRoom={currentRoom} />
          <ChatLayout userId={userId} currentRoom={currentRoom} />
        </RightSideWrapper>
      </ContentWrapper>
    </>
  );
}
