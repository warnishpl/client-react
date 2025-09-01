import { useWebSocketHook } from "../../hooks/useWebSocketHook";
import {
  RoomContainer,
  RoomsHeader,
  RoomsListContent,
  RoomsListWrapper,
} from "./RoomsList.styled";

export default function RoomsList({
  rooms,
  currentRoom,
  setCurrentRoom,
  username,
}) {
  const { sendJsonMessage } = useWebSocketHook();

  function handleRoomChange(newRoom) {
    if (newRoom === currentRoom) return;
    const prevRoom = currentRoom;

    setCurrentRoom(newRoom);

    sendJsonMessage({
      type: "leaveRoom",
      payload: { room: prevRoom },
    });

    sendJsonMessage({
      type: "joinRoom",
      payload: { user: username, room: newRoom },
    });
  }
  return (
    <RoomsListWrapper>
      <RoomsHeader>Rooms:</RoomsHeader>
      <RoomsListContent>
        {rooms.map((room, index) => (
          <RoomContainer
            key={room.id}
            $isActive={room.id === currentRoom}
            $isOdd={index % 2 === 0}
            onClick={() => handleRoomChange(room.id)}
          >
            {room.name} ({room.usersCount})
          </RoomContainer>
        ))}
      </RoomsListContent>
    </RoomsListWrapper>
  );
}
