"use client";
import styled from "styled-components";

export const CanvasAreaContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
`;
export const StyledCanvas = styled.canvas`
  background-color: #fff;
  border-radius: var(--borderRadius);
  cursor: crosshair;
`;
