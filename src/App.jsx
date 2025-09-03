"use client";
import LobbyProvider, { useLobbyContext } from "./context/LobbyContext.jsx";

import UnloggedLayout from "./layouts/UnloggedLayout/UnloggedLayout.jsx";
import LoggedLayout from "./layouts/LoggedLayout/LoggedLayout.jsx";

import { MainWrapper } from "./App.styled.js";

export function AppContent() {
  const {
    lobby: { username, error },
  } = useLobbyContext();

  return (
    <MainWrapper>
      {!username ? (
        <>
          <UnloggedLayout />
          {error}
        </>
      ) : (
        <LoggedLayout />
      )}
    </MainWrapper>
  );
}

export default function App() {
  return (
    <LobbyProvider>
      <AppContent />
    </LobbyProvider>
  );
}
