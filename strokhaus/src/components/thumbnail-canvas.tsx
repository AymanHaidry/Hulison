import React, { useEffect, useRef } from "react";
import { Stroke } from "@workspace/api-client-react/src/generated/api.schemas";

const LINEN_COLOR = "#f0ebe2";

interface ThumbnailCanvasProps {
  strokes: Stroke[];
  className?: string;
}

export const ThumbnailCanvas: React.FC<ThumbnailCanvasProps> = ({
  strokes,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const width = 200;
  const height = 200;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalAlpha = 1;
    ctx.fillStyle = LINEN_COLOR;
    ctx.fillRect(0, 0, width, height);

    if (!strokes || strokes.length === 0) return;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let i = 0; i < strokes.length; i++) {
      const stroke = strokes[i];
      if (stroke.type !== "stroke") continue;

      const prev = i > 0 && strokes[i - 1].type === "stroke" ? strokes[i - 1] : { x: stroke.x, y: stroke.y };

      const px = prev.x * width;
      const py = prev.y * height;
      const cx = stroke.x * width;
      const cy = stroke.y * height;

      const sizeInPixels = stroke.size * width;
      const spread = sizeInPixels * 1.5;
      const numLines = Math.max(1, Math.round(sizeInPixels * 0.4));

      const dx = cx - px;
      const dy = cy - py;
      const len = Math.sqrt(dx * dx + dy * dy);
      const nx = len > 0 ? -dy / len : 0;
      const ny = len > 0 ? dx / len : 0;

      for (let j = 0; j < numLines; j++) {
        const offset = (Math.random() - 0.5) * spread;
        const lineOpacity = stroke.opacity * (0.6 + Math.random() * 0.4) * (1 - stroke.dryness * 0.7);
        const midX = (px + cx) / 2 + (Math.random() - 0.5) * spread * stroke.dryness;
        const midY = (py + cy) / 2 + (Math.random() - 0.5) * spread * stroke.dryness;

        ctx.beginPath();
        ctx.moveTo(px + nx * offset, py + ny * offset);
        ctx.quadraticCurveTo(midX + nx * offset, midY + ny * offset, cx + nx * offset, cy + ny * offset);
        ctx.strokeStyle = stroke.color;
        ctx.globalAlpha = Math.max(0.01, Math.min(1, lineOpacity));
        ctx.lineWidth = Math.max(0.5, sizeInPixels * (0.3 + Math.random() * 0.7));
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }, [strokes]);

  return (
    <div className={`w-full h-full ${className}`}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
