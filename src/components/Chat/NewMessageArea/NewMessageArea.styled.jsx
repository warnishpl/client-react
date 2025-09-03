"use client";
import styled from "styled-components";

export const NewMessageAreaContainer = styled.div`
  display: flex;
  flex-direction: block;
  justify-content: space-between;
  padding-top: 5px;
  margin-top: 5px;
  border-top: 1px solid var(--bg2);
`;
export const NewMessageInput = styled.input`
  padding: 10px;
  flex-grow: 1;
  width: 80%;
  border-radius: var(--borderRadius);
  border: none;
  color: var(--text);
`;
export const SendButton = styled.button`
  padding: 10px 40px;
  border-radius: var(--borderRadius);
  border: none;
  cursor: pointer;
  color: var(--text);
  margin-left: 10px;
`;
