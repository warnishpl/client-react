"use client";
import styled from "styled-components";

export const MessagesWrapper = styled.div`
  height: 100%;
  width: 100%;
  max-height: 30%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
export const MessagesList = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  background-color: var(--bg2);
  margin-bottom: 10px;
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
