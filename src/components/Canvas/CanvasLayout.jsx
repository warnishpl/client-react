import { useCanvas } from "../../hooks/useCanvas.js";
import { useSocket } from "../../hooks/useSocket.js";

import CanvasBoard from "./CanvasBoard/CanvasBoard.jsx";
import Toolbar from "./Toolbar/Toolbar.jsx";

import { CanvasAreaContainer } from "./CanvasLayout.styled.js";
import { useLobbyContext } from "../../context/LobbyContext.jsx";

export default function CanvasLayout() {
  const ws = useSocket("ws://localhost:8080");
  const { currentRoom } = useLobbyContext();

  const {
    canvasRef,
    color,
    setColor,
    lineWidth,
    setLineWidth,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    handleClearCanvas,
  } = useCanvas(ws, currentRoom);

  return (
    <CanvasAreaContainer>
      <CanvasBoard
        ref={canvasRef}
        handleMouseDown={handleMouseDown}
        handleMouseMove={handleMouseMove}
        handleMouseUp={handleMouseUp}
        handleMouseLeave={handleMouseLeave}
      />
      <Toolbar
        color={color}
        setColor={setColor}
        lineWidth={lineWidth}
        setLineWidth={setLineWidth}
        handleClearCanvas={handleClearCanvas}
      />
    </CanvasAreaContainer>
  );
}
