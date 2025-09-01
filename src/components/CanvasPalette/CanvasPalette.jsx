import {
  CanvasPaletteContainer,
  ColorButton,
  LineWidthButton,
  Wrapper,
  ClearCanvasButton,
} from "./CanvasPalette.styled";

export default function CanvasPalette({
  color,
  setColor,
  lineWidth,
  setLineWidth,
  colors,
  lineWidths,
  clearCanvas,
}) {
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

      <ClearCanvasButton onClick={clearCanvas}>Clear</ClearCanvasButton>
    </CanvasPaletteContainer>
  );
}
