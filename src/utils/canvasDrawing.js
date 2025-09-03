export function drawLine(ctx, from, to, color, lineWidth) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.closePath();
}

export function clearCanvas(ctx, width, height) {
  ctx.clearRect(0, 0, width, height);
}
