import { useEffect, useRef, useState } from "react";
import { CanvasAreaContainer, StyledCanvas } from "./CanvasArea.styled";
import CanvasPalette from "../CanvasPalette/CanvasPalette";
import { useWebSocketHook } from "../../hooks/useWebSocketHook";

export default function CanvasArea({
  width = 800,
  height = 600,
  currentRoom,
  drawEvents,
  setDrawEvents,
}) {
  const canvasRef = useRef(null);
  const serverLastPos = useRef(null);

  const { sendJsonMessage } = useWebSocketHook();

  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState("#000");
  const [lineWidth, setLineWidth] = useState(2);

  const colors = ["#000", "#f00", "#0f0", "#00f", "#ff0"];
  const lineWidths = [2, 5, 10];

  useEffect(() => {
    if (!drawEvents.length) return;
    const lastEvent = drawEvents[drawEvents.length - 1];

    if (lastEvent.action === "clear") {
      clearCanvas();
      serverLastPos.current = null;
      setDrawEvents([]);
      return;
    } else {
      const ctx = canvasRef.current.getContext("2d");
      const { x, y } = denormalizePos(lastEvent.pos.x, lastEvent.pos.y);

      ctx.strokeStyle = lastEvent.color;
      ctx.lineWidth = lastEvent.lineWidth;
      ctx.lineCap = "round";

      if (lastEvent.action === "start") {
        serverLastPos.current = { x, y };
      } else if (lastEvent.action === "draw" && serverLastPos.current) {
        ctx.beginPath();
        ctx.moveTo(serverLastPos.current.x, serverLastPos.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.closePath();
        serverLastPos.current = { x, y };
      } else if (lastEvent.action === "end") {
        serverLastPos.current = null;
      }
    }
  }, [drawEvents, currentRoom]);

  function handleMouseDown(e) {
    const { x, y } = getCursorPos(e);

    setLastPos({ x, y });
    setIsDrawing(true);
    sendJsonMessage({
      type: "draw",
      payload: {
        room: currentRoom,
        pos: normalizePos(x, y),
        color,
        lineWidth,
        action: "start",
      },
    });
  }

  function handleMouseMove(e) {
    if (!isDrawing) return;

    const ctx = canvasRef.current.getContext("2d");

    const { x, y } = getCursorPos(e);

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.closePath();

    sendJsonMessage({
      type: "draw",
      payload: {
        room: currentRoom,
        pos: normalizePos(x, y),
        color,
        lineWidth,
        action: "draw",
      },
    });

    setLastPos({ x, y });
  }

  function handleMouseUp(e) {
    setIsDrawing(false);

    const { x, y } = getCursorPos(e);

    sendJsonMessage({
      type: "draw",
      payload: {
        room: currentRoom,
        pos: normalizePos(x, y),
        color,
        lineWidth,
        action: "end",
      },
    });
  }

  function handleMouseLeave(e) {
    if (!isDrawing) return;
    handleMouseUp(e);
  }

  function clearCanvas() {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  }

  function normalizePos(x, y) {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: x / rect.width,
      y: y / rect.height,
    };
  }

  function denormalizePos(x, y) {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: x * rect.width,
      y: y * rect.height,
    };
  }

  function getCursorPos(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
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
        clearCanvas={() => {
          sendJsonMessage({
            type: "draw",
            payload: { room: currentRoom, action: "clear" },
          });
          clearCanvas();
        }}
      />
    </CanvasAreaContainer>
  );
}
