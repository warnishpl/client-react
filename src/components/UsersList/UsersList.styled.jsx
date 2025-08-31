"use client";
import styled from "styled-components";

export const UsersListWrapper = styled.div`
  max-height: 70%;
  min-height: 30%;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;
export const UsersHeader = styled.div`
  text-align: center;
  color: var(--text);
  background-color: var(--bg3);
  padding: 10px;
  border-radius: var(--borderRadius);
  font-weight: bold;
`;
export const UsersListContent = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: var(--text);
  overflow-y: scroll;
  background-color: var(--bg2);
  border-radius: var(--borderRadius);
  &::-webkit-scrollbar {
    width: 10px;
    background-color: var(--bg2);
    border-radius: var(--borderRadius);
  }
  &::-webkit-scrollbar-thumb {
    background-color: var(--bg3);
    border-radius: var(--borderRadius);
  }
`;
export const UserContainer = styled.div`
  font-weight: ${({ $isActive }) => ($isActive ? "bold" : "normal")};
  background-color: ${(props) => (props.$isOdd ? "var(--bg2)" : "var(--bg3)")};
  padding: 10px;
`;
