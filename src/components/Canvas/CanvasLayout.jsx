import { useCanvas } from "../../hooks/useCanvas";
import { useSocket } from "../../hooks/useSocket";
import CanvasBoard from "./CanvasBoard/CanvasBoard";
import { CanvasAreaContainer } from "./CanvasLayout.styled";
import Toolbar from "./Toolbar/Toolbar";

export default function CanvasLayout({ currentRoom }) {
  const ws = useSocket("ws://localhost:8080");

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
  const width = 800;
  const height = 600;

  return (
    <CanvasAreaContainer>
      <CanvasBoard
        ref={canvasRef}
        width={width}
        height={height}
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
