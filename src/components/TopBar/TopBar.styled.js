"use client";
import styled from "styled-components";

export const TopBarContainer = styled.div`
  background-color: var(--bg3);
  width: 100%;
  height: 40px;
  border-radius: var(--borderRadius);
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
`;
export const LogoutButton = styled.button`
  padding: 5px 20px;
  border-radius: var(--borderRadius);
  border: none;
  cursor: pointer;
  color: var(--text);
  margin-left: 10px;
`;
