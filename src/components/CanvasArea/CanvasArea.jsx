import { useRef, useState } from "react";
import { CanvasAreaContainer, StyledCanvas } from "./CanvasArea.styled";
import CanvasPalette from "../CanvasPalette/CanvasPalette";

export default function CanvasArea({ width = 800, height = 600 }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState("#000");
  const [lineWidth, setLineWidth] = useState(2);

  const colors = ["#000", "#f00", "#0f0", "#00f", "#ff0"];
  const lineWidths = [2, 5, 10];

  function handleMouseDown(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    setLastPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setIsDrawing(true);
  }

  function handleMouseMove(e) {
    if (!isDrawing) return;

    const ctx = canvasRef.current.getContext("2d");
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.closePath();

    setLastPos({ x, y });
  }

  function handleMouseUp() {
    setIsDrawing(false);
  }
  function handleMouseLeave() {
    setIsDrawing(false);
  }

  function clearCanvas() {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  }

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
      <CanvasPalette
        color={color}
        setColor={setColor}
        lineWidth={lineWidth}
        setLineWidth={setLineWidth}
        colors={colors}
        lineWidths={lineWidths}
        clearCanvas={clearCanvas}
      />
    </CanvasAreaContainer>
  );
}
