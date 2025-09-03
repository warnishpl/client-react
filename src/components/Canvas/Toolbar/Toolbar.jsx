import {
  CanvasPaletteContainer,
  ColorButton,
  LineWidthButton,
  Wrapper,
  ClearCanvasButton,
} from "./Toolbar.styled.js";

export default function Toolbar({
  color,
  setColor,
  lineWidth,
  setLineWidth,
  handleClearCanvas,
}) {
  const colors = ["#000", "#f00", "#0f0", "#00f", "#ff0"];
  const lineWidths = [2, 5, 10];
  return (
    <CanvasPaletteContainer>
      <Wrapper>
        Color:
        {colors.map((c) => (
          <ColorButton
            key={c}
            $color={c}
            $isActive={color === c}
            onClick={() => setColor(c)}
          />
        ))}
      </Wrapper>

      <Wrapper>
        Thickness:
        {lineWidths.map((w) => (
          <LineWidthButton
            key={w}
            onClick={() => setLineWidth(w)}
            $isActive={w === lineWidth}
          >
            {w}
          </LineWidthButton>
        ))}
      </Wrapper>

      <ClearCanvasButton onClick={handleClearCanvas}>Clear</ClearCanvasButton>
    </CanvasPaletteContainer>
  );
}
