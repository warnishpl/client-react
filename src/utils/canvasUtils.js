export function normalizePos(canvasRef, x, y) {
  const rect = canvasRef.current.getBoundingClientRect();
  return { x: x / rect.width, y: y / rect.height };
}

export function denormalizePos(canvasRef, x, y) {
  const rect = canvasRef.current.getBoundingClientRect();
  return { x: x * rect.width, y: y * rect.height };
}

export function getCursorPos(canvasRef, e) {
  const rect = canvasRef.current.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}