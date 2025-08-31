"use client";
import styled from "styled-components";

export const RoomsListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;

  background-color: var(--bg2);
  border-radius: var(--borderRadius);
`;
export const RoomsHeader = styled.div`
  text-align: center;
  color: var(--text);
  background-color: var(--bg3);
  padding: 10px;
  border-radius: var(--borderRadius);
  font-weight: bold;
`;
export const RoomsListContent = styled.div`
  display: flex;
  flex-direction: column;
  height: max-content;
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
export const RoomContainer = styled.div`
  padding: 10px;
  cursor: pointer;
  font-weight: ${({ $isActive }) => ($isActive ? "bold" : "normal")};
  background-color: ${({ $isOdd, $isActive }) =>
    $isActive ? "var(--accent)" : $isOdd ? "var(--bg2)" : "var(--bg3)"};
`;
