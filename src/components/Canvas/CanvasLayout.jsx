import { useCanvas } from "../../hooks/useCanvas.js";

import CanvasBoard from "./CanvasBoard/CanvasBoard.jsx";
import Toolbar from "./Toolbar/Toolbar.jsx";

import { CanvasAreaContainer } from "./CanvasLayout.styled.js";
import { useLobbyContext } from "../../context/LobbyContext.jsx";

export default function CanvasLayout() {
  const {
    lobby: { currentRoom },
    ws,
  } = useLobbyContext();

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
