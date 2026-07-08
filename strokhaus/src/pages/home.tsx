import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Canvas } from "@/components/canvas-renderer";
import { useCanvasWebsocket } from "@/hooks/use-canvas-websocket";
import { useGetCurrentPainting, useGetStats, useGetArtist, useHealthCheck } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const PHASE_NAMES: Record<number, string> = {
  1: "Silence",
  2: "Construction",
  3: "Color masses",
  4: "Thinking",
  5: "Correction",
  6: "Discovery",
  7: "Detail",
  8: "Signature"
};

export default function Home() {
  const { data: currentPainting, isLoading: isLoadingPainting } = useGetCurrentPainting();
  const { data: stats } = useGetStats();
  const { data: artist } = useGetArtist();
  const { data: health } = useHealthCheck();
  
  const { strokes, phase, mood, strokeCount, isThinking, isConnected, seedState } = useCanvasWebsocket();

  // Initialize with REST data if websocket hasn't pushed state yet
  useEffect(() => {
    if (currentPainting && strokes.length === 0) {
      seedState(
        currentPainting.strokes || [], 
        currentPainting.phase, 
        currentPainting.mood, 
        currentPainting.strokeCount
      );
    }
  }, [currentPainting, strokes.length, seedState]);

  const displayPhase = phase || currentPainting?.phase || 1;
  const displayMood = mood || currentPainting?.mood || "still";
  const displayStrokeCount = strokeCount || currentPainting?.strokeCount || 0;
  const paintingNumber = currentPainting?.id ? `M-${currentPainting.id.toString().padStart(5, '0')}` : "M-00000";

  return (
    <Layout>
      <div className="flex-1 flex flex-col h-[100dvh] relative pt-32 pb-12 px-6">
        
        {/* Plaque metadata (left side) */}
        <div className="absolute left-6 md:left-12 bottom-12 z-20 flex flex-col gap-2 mix-blend-difference pointer-events-none text-foreground/80 max-w-sm">
          <div className="font-mono text-xs tracking-widest uppercase opacity-60">Currently Viewing</div>
          <div className="font-serif text-xl mb-4">{paintingNumber}</div>
          
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[10px] tracking-widest uppercase">
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Artist</span>
              <span>{artist?.name || "Machine"}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Phase</span>
              <span>{displayPhase}. {PHASE_NAMES[displayPhase] || "Unknown"}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Mood</span>
              <span>{displayMood}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Strokes</span>
              <span>{displayStrokeCount.toLocaleString()}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Viewers</span>
              <span>{stats?.activeViewers || 1}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Server</span>
              <span>{health?.status === "ok" ? "Nominal" : "Degraded"}</span>
            </div>
          </div>
          
          <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest">
            <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? (isThinking ? 'bg-amber-500 animate-pulse' : 'bg-green-500') : 'bg-red-500'}`} />
            <span className="opacity-50">
              {!isConnected ? "Reconnecting..." : isThinking ? "Artist is thinking..." : "Live"}
            </span>
          </div>
        </div>

        {/* Center Canvas */}
        <div className="flex-1 w-full h-full flex items-center justify-center pb-24 md:pb-0 z-10">
          {isLoadingPainting ? (
            <div className="w-[80vw] h-[80vw] md:w-[60vh] md:h-[60vh] max-w-2xl max-h-2xl bg-muted/20 animate-pulse rounded-sm" />
          ) : (
            <div className="w-[90vw] h-[90vw] md:w-[70vh] md:h-[70vh] max-w-4xl max-h-4xl">
              <Canvas strokes={strokes} />
            </div>
          )}
        </div>
        
      </div>
    </Layout>
  );
}
