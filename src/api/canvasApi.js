export function sendStroke(
  sendJsonMessage,
  { room, pos, color, lineWidth, action }
) {
  sendJsonMessage({
    type: "draw",
    payload: { room, pos, color, lineWidth, action },
  });
}

export function isDrawMessage(msg) {
  return msg?.type === "draw";
}

export function sendClear(sendJsonMessage, room) {
  sendJsonMessage({
    type: "draw",
    payload: { room, action: "clear" },
  });
}
