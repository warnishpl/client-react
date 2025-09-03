import { useLobbyContext } from "../../context/LobbyContext.jsx";

import {
  UsersHeader,
  UsersListWrapper,
  UsersListContent,
  UserContainer,
} from "./UsersList.styled.js";

export default function UsersList() {
  const {
    lobby: { users, username },
  } = useLobbyContext();

  return (
    <UsersListWrapper>
      <UsersHeader>Players: {users.length}</UsersHeader>
      <UsersListContent>
        {users.map((user, index) => {
          return (
            <UserContainer
              $isActive={user.name === username}
              key={user.id}
              $isOdd={index % 2 === 0}
            >{`${user.name} (${user.id})`}</UserContainer>
          );
        })}
      </UsersListContent>
    </UsersListWrapper>
  );
}
