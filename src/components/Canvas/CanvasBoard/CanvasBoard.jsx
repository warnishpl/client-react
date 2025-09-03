import { useEffect, useState } from "react";
import { StyledCanvas } from "./CanvasBoard.styled.js";

export default function CanvasBoard({
  ref,
  handleMouseDown,
  handleMouseMove,
  handleMouseUp,
  handleMouseLeave,
}) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // monitoruje rozmiar okna
  useEffect(() => {
    function updateSize() {
      const maxWidth = window.innerWidth * 0.7;
      const maxHeight = window.innerHeight * 0.7;

      // zachowanie proporcji 4:3
      let width = maxWidth;
      let height = (width * 3) / 4;

      if (height > maxHeight) {
        height = maxHeight;
        width = (height * 4) / 3;
      }

      setDimensions({ width, height });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <StyledCanvas
      ref={ref}
      width={dimensions.width}
      height={dimensions.height}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    />
  );
}
