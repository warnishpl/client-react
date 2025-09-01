"use client";
import styled from "styled-components";

export const CanvasPaletteContainer = styled.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
`;
export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  font-weight: bold;
`;

export const ColorButton = styled.button`
  background-color: ${(props) => props.$color};
  width: 24px;
  height: 24px;
  border: ${(props) => (props.$isActive ? "2px solid #000" : "1px solid #ccc")};
  cursor: pointer;
  margin-left: 5px;
`;

export const LineWidthButton = styled.button`
  background-color: ${(props) => props.$color};
  width: 24px;
  height: 24px;
  border: ${(props) => (props.$isActive ? "2px solid #000" : "1px solid #ccc")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 5px;
`;
export const ClearCanvasButton = styled.button`
  padding: 5px 20px;
  border-radius: var(--borderRadius);
  border: none;
  cursor: pointer;
  color: var(--text);
  margin-left: auto;
`;
