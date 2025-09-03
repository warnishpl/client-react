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

export default function LoggedLayout() {
  return (
    <>
      <TopBar />
      <ContentWrapper>
        <LeftSideWrapper>
          <UsersList />
          <RoomsList />
        </LeftSideWrapper>
        <RightSideWrapper>
          <CanvasLayout />
          <ChatLayout />
        </RightSideWrapper>
      </ContentWrapper>
    </>
  );
}
