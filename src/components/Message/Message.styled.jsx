"use client";
import styled from "styled-components";

export const MessageContainer = styled.div`
  max-width: 75%;
  align-self: ${(props) => (props.$isOwn ? "flex-end" : "flex-start")};
  color: var(--text);
  background-color: ;
  background-color: ${(props) =>
    props.$isOwn ? "var(--own-message)" : "var(--foreign-message)"};
  margin: 5px;
  padding: 5px 10px;
  border-radius: var(--borderRadius);
`;
export const MessageTimeContainer = styled.div`
  font-size: 0.6em;
  color: var(--text2);
  margin-top: 3px;
  text-align: right;
`;
