"use client";
import styled from "styled-components";

export const MainWrapper = styled.div`
  height: 100%;
  width: min(100% - 2rem, var(--maxw));
  background-color: var(--bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;
