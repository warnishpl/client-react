"use client";
import styled from "styled-components";

export const CanvasAreaContainer = styled.div`
  height: 500px;
  flex-shrink: 0;
  border-radius: var(--borderRadius);
  overflow: hidden;
  border: 1px solid black;
  background-color: white;
`;
export const Canvas = styled.canvas`
  width: 100%;
  height: 100%;
`;
