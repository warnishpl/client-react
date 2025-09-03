"use client";
import { createContext, useContext } from "react";

import { useSocket } from "../hooks/useSocket.js";
import { useLobby } from "../hooks/useLobby.js";

export const LobbyContext = createContext(null);

export function useLobbyContext() {
  const context = useContext(LobbyContext);
  if (!context)
    throw new Error("useLobbyContext must be used within a LobbyProvider");
  return context;
}

export default function LobbyProvider({ children }) {
  const ws = useSocket();
  const lobby = useLobby(ws);

  return (
    <LobbyContext.Provider value={{ws, lobby}}>{children}</LobbyContext.Provider>
  );
}
