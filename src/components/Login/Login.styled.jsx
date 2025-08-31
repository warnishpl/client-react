"use client";
import styled from "styled-components";

export const LoginWrapper = styled.div`
  width: 450px;
  height: 200px;
  background-color: var(--bg2);
  border-radius: var(--borderRadius);
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
`;
export const UsernameInput = styled.input`
  padding: 10px;
  border-radius: var(--borderRadius);
  border: none;
  color: var(--text);
`;
export const LoginButton = styled.button`
  padding: 10px 40px;
  border-radius: var(--borderRadius);
  border: none;
  cursor: pointer;
  color: var(--text);
`;
export const RoomInput = styled.input`
  padding: 10px;
  border-radius: var(--borderRadius);
  border: none;
  color: var(--text);
`;
