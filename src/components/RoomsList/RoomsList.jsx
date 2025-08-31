import {
  RoomContainer,
  RoomsHeader,
  RoomsListContent,
  RoomsListWrapper,
} from "./RoomsList.styled";

export default function RoomsList({ rooms, currentRoom, setCurrentRoom }) {
  return (
    <RoomsListWrapper>
      <RoomsHeader>Pokoje:</RoomsHeader>
      <RoomsListContent>
        {rooms.map((room, index) => (
          <RoomContainer
            key={room.id}
            $isActive={room.id === currentRoom}
            $isOdd={index % 2 === 0}
            onClick={() => setCurrentRoom(room.id)}
          >
            {room.name} ({room.usersCount})
          </RoomContainer>
        ))}
      </RoomsListContent>
    </RoomsListWrapper>
  );
}
