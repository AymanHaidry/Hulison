import { useState, useMemo, useEffect } from "react";
import { Layout } from "@/components/layout";
import { useListPaintings } from "@workspace/api-client-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { ThumbnailCanvas } from "@/components/thumbnail-canvas";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function Archive() {
  const [q, setQ] = useState("");
  const debouncedQ = useDebounce(q, 300);
  const [mood, setMood] = useState("");
  const [period, setPeriod] = useState("");

  const { data, isLoading } = useListPaintings({ 
    page: 1, 
    limit: 50,
    q: debouncedQ || undefined,
    mood: mood || undefined,
    period: period || undefined
  });

  const uniqueMoods = useMemo(() => {
    if (!data?.paintings) return [];
    return Array.from(new Set(data.paintings.map(p => p.mood))).filter(Boolean);
  }, [data?.paintings]);

  const uniquePeriods = useMemo(() => {
    if (!data?.paintings) return [];
    return Array.from(new Set(data.paintings.map(p => p.period))).filter(Boolean);
  }, [data?.paintings]);

  return (
    <Layout>
      <div className="flex-1 flex flex-col pt-32 md:pt-48 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto w-full">

        <div className="mb-12">
          <h2 className="font-serif text-3xl md:text-5xl mb-4">The Archive</h2>
          <p className="font-mono text-xs uppercase tracking-widest opacity-50 max-w-md leading-relaxed">
            Completed works by the resident artificial artist. The progression of machine thought.
          </p>
        </div>

        <div className="glass-panel p-4 mb-16 flex flex-col md:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="Search by title..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 bg-transparent border-b border-border focus:border-primary outline-none px-2 py-2 font-mono text-sm placeholder:opacity-40 w-full"
          />
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="bg-background border border-border focus:border-primary outline-none px-3 py-2 font-mono text-sm w-full md:w-48 appearance-none rounded-none"
          >
            <option value="">All moods</option>
            {uniqueMoods.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-background border border-border focus:border-primary outline-none px-3 py-2 font-mono text-sm w-full md:w-48 appearance-none rounded-none"
          >
            <option value="">All periods</option>
            {uniquePeriods.map(p => (
              <option key={p} value={p as string}>{p}</option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="aspect-square w-full bg-muted/20 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-1/2 bg-muted/20 animate-pulse" />
                  <div className="h-3 w-1/3 bg-muted/20 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : !data?.paintings || data.paintings.length === 0 ? (
          <div className="flex-1 flex items-center justify-center min-h-[40vh]">
            <p className="font-serif text-xl italic text-center max-w-lg opacity-70">
              The archive is empty. No works found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
            {data.paintings.map((painting) => (
              <Link
                key={painting.id}
                href={`/archive/${painting.id}`}
                className="group block"
                data-testid={`card-painting-${painting.id}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="aspect-square w-full relative overflow-hidden border-[4px] border-[rgba(212,165,116,0.4)]">
                    <ThumbnailCanvas strokes={painting.previewStrokes} />
                    {painting.isExtraordinary && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-none bg-amber-400 shadow-lg shadow-amber-400/50" />
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                  </div>

                  <div className="flex flex-col">
                    <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1 flex justify-between">
                      <span>{painting.museumNumber}</span>
                      <span>{format(new Date(painting.completedAt), "MMM d, yyyy")}</span>
                    </div>
                    <h3 className="font-serif text-lg group-hover:text-white transition-colors">
                      {painting.title}
                    </h3>
                    <div className="font-mono text-[9px] uppercase tracking-widest opacity-50 mt-1">
                      {painting.mood}
                      {painting.period ? ` · ${painting.period}` : ""}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
