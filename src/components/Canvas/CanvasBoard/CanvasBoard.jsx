import { StyledCanvas } from "./CanvasBoard.styled.js";

export default function CanvasBoard({
  ref,
  width,
  height,
  handleMouseDown,
  handleMouseMove,
  handleMouseUp,
  handleMouseLeave,
}) {
  return (
    <StyledCanvas
      ref={ref}
      width={width}
      height={height}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    />
  );
}
