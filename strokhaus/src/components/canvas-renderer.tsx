import React, { useEffect, useRef } from "react";
import { Stroke } from "@workspace/api-client-react/src/generated/api.schemas";

const LINEN_COLOR = "#e8e4dc";

interface CanvasProps {
  strokes: Stroke[];
  width?: number;
  height?: number;
  className?: string;
}

export const Canvas: React.FC<CanvasProps> = ({
  strokes,
  width = 800,
  height = 800,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const signatureImgRef = useRef<HTMLImageElement | null>(null);
  // useRef so updates are instant — no stale-closure lag between renders
  const renderedCount = useRef(0);

  useEffect(() => {
    const img = new Image();
    img.src = '/signature.png';
    img.onload = () => {
      signatureImgRef.current = img;
    };
  }, []);

  const fillBackground = (ctx: CanvasRenderingContext2D) => {
    ctx.globalAlpha = 1;
    ctx.fillStyle = LINEN_COLOR;
    ctx.fillRect(0, 0, width, height);
  };

  // Responsive sizing
  useEffect(() => {
    const resize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      const size = Math.min(containerRef.current.clientWidth, containerRef.current.clientHeight) * 0.95;
      canvasRef.current.style.width = `${size}px`;
      canvasRef.current.style.height = `${size}px`;
    };
    window.addEventListener("resize", resize);
    resize();
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Fill linen on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    fillBackground(ctx);
    renderedCount.current = 0;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Draw strokes — works for both live streaming and archived replay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const current = renderedCount.current;

    if (strokes.length === 0) {
      // New painting started — clear canvas
      if (current > 0) {
        fillBackground(ctx);
        renderedCount.current = 0;
      }
      return;
    }

    if (strokes.length < current) {
      // Strokes array was replaced (e.g. archive replay) — full redraw
      fillBackground(ctx);
      drawStrokes(ctx, strokes, 0, strokes.length);
      renderedCount.current = strokes.length;
      return;
    }

    // Incremental — only draw newly arrived strokes
    if (strokes.length > current) {
      drawStrokes(ctx, strokes, current, strokes.length);
      renderedCount.current = strokes.length;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strokes]);

  const drawStrokes = (
    ctx: CanvasRenderingContext2D,
    strokesArray: Stroke[],
    startIdx: number,
    endIdx: number,
  ) => {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let i = startIdx; i < endIdx; i++) {
      const stroke = strokesArray[i];
      if (stroke.type !== "stroke") continue;

      const prev =
        i > 0 && strokesArray[i - 1].type === "stroke"
          ? strokesArray[i - 1]
          : { x: stroke.x, y: stroke.y };

      const px = prev.x * width;
      const py = prev.y * height;
      const cx = stroke.x * width;
      const cy = stroke.y * height;

      // Scale normalized size (0–1) to pixels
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
        const lineOpacity =
          stroke.opacity * (0.6 + Math.random() * 0.4) * (1 - stroke.dryness * 0.7);
        const midX = (px + cx) / 2 + (Math.random() - 0.5) * spread * stroke.dryness;
        const midY = (py + cy) / 2 + (Math.random() - 0.5) * spread * stroke.dryness;

        ctx.beginPath();
        ctx.moveTo(px + nx * offset, py + ny * offset);
        ctx.quadraticCurveTo(
          midX + nx * offset,
          midY + ny * offset,
          cx + nx * offset,
          cy + ny * offset,
        );
        ctx.strokeStyle = stroke.color;
        ctx.globalAlpha = Math.max(0.01, Math.min(1, lineOpacity));
        ctx.lineWidth = Math.max(0.5, sizeInPixels * (0.3 + Math.random() * 0.7));
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Draw signature
    if (signatureImgRef.current) {
      const img = signatureImgRef.current;
      const sigW = width * 0.12;
      const sigH = sigW * (img.height / img.width);
      ctx.globalAlpha = 0.35;
      ctx.drawImage(img, width - sigW - width * 0.04, height - sigH - height * 0.04, sigW, sigH);
      ctx.globalAlpha = 1;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center w-full h-full ${className}`}
    >
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="linen-texture rounded-sm"
          data-testid="painting-canvas"
        />
        <div className="absolute inset-0 pointer-events-none border-[12px] border-[rgba(212,165,116,0.4)] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] z-10" />
      </div>
    </div>
  );
};
