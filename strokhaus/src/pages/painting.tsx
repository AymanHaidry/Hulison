import { Layout } from "@/components/layout";
import { Canvas } from "@/components/canvas-renderer";
import { useGetPainting, getGetPaintingQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { format } from "date-fns";
import type { Stroke } from "@workspace/api-client-react/src/generated/api.schemas";

export default function PaintingDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: painting, isLoading } = useGetPainting(id, {
    query: {
      enabled: !!id,
      queryKey: getGetPaintingQueryKey(id),
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse font-mono text-xs uppercase tracking-widest opacity-50">
            Retrieving record...
          </div>
        </div>
      </Layout>
    );
  }

  if (!painting) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="font-serif text-2xl italic opacity-70">Artwork not found</div>
          <Link
            href="/archive"
            className="font-mono text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-colors"
          >
            Return to archive
          </Link>
        </div>
      </Layout>
    );
  }

  const strokes = (painting.strokeHistory ?? []) as Stroke[];

  return (
    <Layout>
      <div className="flex-1 flex flex-col md:flex-row h-full pt-24 md:pt-0">

        {/* Left — Metadata plaque */}
        <div className="w-full md:w-1/3 lg:w-1/4 md:h-[100dvh] flex flex-col justify-center px-8 py-12 md:pl-16 md:pr-12 md:sticky md:top-0 order-2 md:order-1">
          <div className="max-w-sm space-y-10">
            <div>
              <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-3">
                {painting.museumNumber}
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl leading-tight mb-2">
                {painting.title}
              </h2>
              {painting.isExtraordinary && (
                <div className="inline-block mt-2 px-2 py-1 border border-amber-500/30 text-amber-500/80 font-mono text-[9px] uppercase tracking-widest">
                  Notable Work
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Date</span>
                <span>{format(new Date(painting.completedAt), "MMMM d, yyyy")}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Duration</span>
                <span>{Math.floor(painting.duration / 60)}m {painting.duration % 60}s</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Strokes</span>
                <span>{painting.strokeCount.toLocaleString()}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Mood</span>
                <span className="capitalize">{painting.mood}</span>
              </div>
              {painting.period && (
                <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                  <span className="opacity-40 uppercase tracking-widest">Period</span>
                  <span className="capitalize">{painting.period}</span>
                </div>
              )}
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Viewers</span>
                <span>{painting.viewerCount}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4 font-mono text-xs">
                <span className="opacity-40 uppercase tracking-widest">Seed</span>
                <span className="opacity-70 tabular-nums">{Math.round(painting.seed)}</span>
              </div>
            </div>

            {painting.palette && painting.palette.length > 0 && (
              <div className="pt-6 border-t border-white/10">
                <div className="font-mono text-[10px] opacity-40 uppercase tracking-widest mb-3">
                  Palette
                </div>
                <div className="flex flex-wrap gap-2">
                  {painting.palette.map((color, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 border border-white/20 shadow-sm"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-white/10">
              <button
                onClick={() => {
                  const canvas = document.querySelector('[data-testid="painting-canvas"]') as HTMLCanvasElement;
                  if (!canvas) return;
                  const link = document.createElement('a');
                  link.download = `hulison-${painting.museumNumber}-${painting.title.replace(/\s+/g, '-').toLowerCase()}.png`;
                  link.href = canvas.toDataURL('image/png');
                  link.click();
                }}
                className="w-full glass-panel text-mono text-xs uppercase tracking-widest py-3 text-center transition-colors hover:bg-primary/10"
              >
                Download PNG
              </button>
            </div>

            <div className="pt-4">
              <Link
                href="/archive"
                className="font-mono text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity border-b border-white/20 pb-1"
              >
                ← Archive
              </Link>
            </div>
          </div>
        </div>

        {/* Right — The artwork */}
        <div className="w-full md:w-2/3 lg:w-3/4 min-h-[50vh] flex items-center justify-center p-8 md:p-16 order-1 md:order-2">
          <div className="w-full max-w-3xl aspect-square">
            <Canvas strokes={strokes} />
          </div>
        </div>

      </div>
    </Layout>
  );
}
