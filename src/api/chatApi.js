export function sendOwnMessage(sendJsonMessage, room, text, userId, user) {
  sendJsonMessage({
    type: "message",
    payload: {
      room,
      text,
      id: userId,
      user,
    },
  });
}

export function sendSystemMessage(sendJsonMessage, room, text) {
  sendJsonMessage({
    type: "system",
    payload: { room, text },
  });
}

export function clearHistory(sendJsonMessage, room) {
  sendJsonMessage({
    type: "clearHistory",
    payload: { room },
  });
}

export function isChatMessage(msg) {
  return (
    msg?.type === "message" ||
    msg?.type === "system" ||
    msg?.type === "clearHistory"
  );
}
