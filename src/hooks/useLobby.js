import { useEffect, useState } from "react";

export function useLobby({ lastJsonMessage }) {
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState("");
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lastJsonMessage) return;

    const { type, payload } = lastJsonMessage;

    switch (type) {
      case "error":
        setError(payload.text);
        break;
      case "loginAck":
        if (!payload.ack) return;
        setCurrentRoom(payload.room);
        setUsername(payload.user);
        setUserId(payload.id);
        setError(null);
        break;
      case "usersList":
        setUsers(payload.users);
        break;
      case "roomsList":
        setRooms(payload.rooms);
        break;

      default:
        break;
    }
  }, [lastJsonMessage]);

  return {
    users,
    setUsers,
    rooms,
    setRooms,
    currentRoom,
    setCurrentRoom,
    username,
    setUsername,
    userId,
    setUserId,
    error,
    setError,
  };
}
