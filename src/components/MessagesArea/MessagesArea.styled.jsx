"use client";
import styled from "styled-components";

export const MessagesWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

export const MessagesList = styled.div`
  background-color: var(--bg);
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  border-radius: var(--borderRadius);
  &::-webkit-scrollbar {
    width: 10px;
    border-radius: var(--borderRadius);
  }
  &::-webkit-scrollbar-thumb {
    background-color: var(--bg2);
    border-radius: var(--borderRadius);
  }
`;
