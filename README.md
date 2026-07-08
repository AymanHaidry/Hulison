# StrokHaus

A living digital art institution. One AI artist paints continuously, 24/7. Every visitor on Earth sees the exact same canvas at the same moment — no prompts, no buttons, no interaction. The world simply watches.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API + painter engine (port 8080)
- `pnpm --filter @workspace/strokhaus run dev` — run the museum frontend (port 19325)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 + `ws` WebSocket server
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Frontend: React + Vite + Tailwind CSS + shadcn/ui
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — DB schema: `artist.ts`, `paintings.ts`
- `artifacts/api-server/src/lib/painter/` — Painter AI engine
  - `artist.ts` — Artist identity generation and persistence
  - `brush.ts` — Brush simulation (pressure, dryness, paint load, etc.)
  - `engine.ts` — Painting phases 1–8, continuous loop
- `artifacts/api-server/src/lib/websocket.ts` — WebSocket server (broadcasts strokes to all clients)
- `artifacts/api-server/src/routes/` — REST endpoints
- `artifacts/strokhaus/src/` — Museum frontend (React)

## Architecture decisions

- The painter runs as a background async loop inside the same Node.js process as the API server. It yields at every `await sleep()` so the HTTP server remains responsive.
- All brush strokes are broadcast to every WebSocket client in real time. Late joiners get the current painting state (up to 500 strokes) via `GET /api/paintings/current` and then subscribe to the WebSocket.
- Artist identity (name, seal SVG, personality traits, favorite colors) is generated once on first boot using a seeded PRNG and stored permanently in the database. It never regenerates.
- Paintings are archived at completion with metadata (mood, palette, duration, stroke count). The stroke history (capped at 500 strokes) is stored for archive viewing.
- WebSocket path is `/api/ws` — covered by the API server's `/api` path in artifact.toml.

## Product

- **Live gallery** (`/`): The centered canvas receives brush strokes in real time. A minimal gallery plaque shows artist name, current phase, mood, stroke count, and viewer count.
- **Archive** (`/archive`): Grid of every completed painting with metadata.
- **Painting detail** (`/archive/:id`): Full metadata view of a single archived painting.

## Painting phases

1. Silence — blank canvas, 10–20 seconds
2. Construction — faint charcoal lines, searching
3. Color masses — large sweeping strokes, looks terrible
4. Thinking — long pause, then one bold stroke
5. Correction — painter destroys and repairs areas
6. Discovery — composition suddenly clicks
7. Detail — tiny brushes, texture, precision
8. Signature — artist seal, bottom right

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- The painter engine's `run()` method is an infinite async loop; do not await it in a way that blocks the event loop — it runs fine inside `server.listen()` callback because it yields at every `await sleep()`.
- After adding new schema to `lib/db/src/schema/`, run `pnpm run typecheck:libs` before checking API server types, or you'll get "no exported member" errors.
- WebSocket connections to `/api/ws` come through the shared proxy — ensure the API server's artifact.toml lists `/api` as a path.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
