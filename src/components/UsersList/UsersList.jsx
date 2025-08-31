import {
  UsersHeader,
  UsersListWrapper,
  UsersListContent,
  UserContainer,
} from "./UsersList.styled";

export default function UsersList({ users }) {
  return (
    <UsersListWrapper>
      <UsersHeader>Players: {users.length}</UsersHeader>
      <UsersListContent>
        {users.map((user, index) => {
          return (
            <UserContainer
              key={user.id}
              $isOdd={index % 2 === 0}
            >{`${user.name} (${user.id})`}</UserContainer>
          );
        })}
      </UsersListContent>
    </UsersListWrapper>
  );
}
