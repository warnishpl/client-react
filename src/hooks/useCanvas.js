import { useEffect, useRef, useState } from "react";

import { sendStroke, isDrawMessage, sendClear } from "../api/canvasApi.js";

import {
  getCursorPos,
  normalizePos,
  denormalizePos,
} from "../utils/canvasUtils.js";
import { drawLine, clearCanvas } from "../utils/canvasDrawing.js";

export function useCanvas({ sendJsonMessage, lastJsonMessage }, currentRoom) {
  const canvasRef = useRef(null);
  const serverLastPos = useRef(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState("#000");
  const [lineWidth, setLineWidth] = useState(2);

  // obsługa wiadomości z serwera
  useEffect(() => {
    if (!lastJsonMessage || !isDrawMessage(lastJsonMessage)) return;

    const event = lastJsonMessage.payload;
    const ctx = canvasRef.current.getContext("2d");

    if (event.action === "clear") {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      serverLastPos.current = null;
      return;
    }

    const { x, y } = denormalizePos(canvasRef, event.pos.x, event.pos.y);

    if (event.action === "start") {
      serverLastPos.current = { x, y };
    } else if (event.action === "draw" && serverLastPos.current) {
      drawLine(
        ctx,
        serverLastPos.current,
        { x, y },
        event.color,
        event.lineWidth
      );
      serverLastPos.current = { x, y };
    } else if (event.action === "end") {
      serverLastPos.current = null;
    }
  }, [lastJsonMessage]);

  // czyszczenie canvasa przy zmianie pokoju
  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    clearCanvas(ctx, canvasRef.current.width, canvasRef.current.height);
    serverLastPos.current = null;
  }, [currentRoom]);

  function handleMouseDown(e) {
    const { x, y } = getCursorPos(canvasRef, e);
    setLastPos({ x, y });
    setIsDrawing(true);
    sendStroke(sendJsonMessage, {
      room: currentRoom,
      pos: normalizePos(canvasRef, x, y),
      color,
      lineWidth,
      action: "start",
    });
  }

  function handleMouseMove(e) {
    if (!isDrawing) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getCursorPos(canvasRef, e);

    // rysowanie lokalne
    drawLine(ctx, lastPos, { x, y }, color, lineWidth);

    sendStroke(sendJsonMessage, {
      room: currentRoom,
      pos: normalizePos(canvasRef, x, y),
      color,
      lineWidth,
      action: "draw",
    });

    setLastPos({ x, y });
  }

  function handleMouseUp(e) {
    setIsDrawing(false);
    const { x, y } = getCursorPos(canvasRef, e);
    sendStroke(sendJsonMessage, {
      room: currentRoom,
      pos: normalizePos(canvasRef, x, y),
      color,
      lineWidth,
      action: "end",
    });
  }

  function handleMouseLeave(e) {
    if (!isDrawing) return;
    handleMouseUp(e);
  }

  function handleClearCanvas() {
    const ctx = canvasRef.current.getContext("2d");
    clearCanvas(ctx, canvasRef.current.width, canvasRef.current.height);
    sendClear(sendJsonMessage, currentRoom);
  }

  return {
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
  };
}
