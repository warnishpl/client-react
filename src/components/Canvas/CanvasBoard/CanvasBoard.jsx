import { CanvasAreaContainer, StyledCanvas } from "./CanvasBoard.styled";
import Toolbar from "../Toolbar/Toolbar.jsx";
import { useWebSocketHook } from "../../../hooks/useWebSocketHook";
import { useCanvas } from "../../../hooks/useCanvas.js";

export default function CanvasBoard({
  width = 800,
  height = 600,
  currentRoom,
}) {
  const ws = useWebSocketHook("ws://localhost:8080");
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
      <StyledCanvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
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
