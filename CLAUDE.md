# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run both servers concurrently (frontend + backend)
npm run dev          # Vite dev server → http://localhost:5173
npm run dev:api      # Express backend → http://localhost:3001

# Build & lint
npm run build        # tsc -b && vite build
npm run lint         # ESLint
npm run preview      # Preview production build
```

> There are no tests configured yet.

## Architecture

This is a two-process full-stack app:

- **Frontend** (`src/`): React 19 + TypeScript, built and served by Vite on port 5173.
- **Backend** (`api/server.js`): Node.js + Express on port 3001. **This file does not exist yet and needs to be created.**

During development, Vite proxies all `/api/*` requests to `http://localhost:3001`, so the frontend just calls `/api/...` without worrying about CORS or the backend port.

### Data flow
```
Browser → Vite (5173) → [proxy /api/*] → Express (3001) → response
```

### Current API
| Method | Path | Response |
|---|---|---|
| GET | `/api/message` | `{ message: string }` |

`App.tsx` is the only frontend component. It fetches `/api/message` on button click and renders the returned `message` string.
