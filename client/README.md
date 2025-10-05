# Bookshop Management Front‑End (React + Vite + Tailwind/DaisyUI)

Front‑end single page application for managing a bookstore inventory (Books, Journals, Comics) consuming the provided REST API: `https://bookshop-api-er7t.onrender.com/api`.

## Features

* Dashboard with high‑level stats by type & status
* Items list with client side filtering (type, status, text search)
* View item detail (generic across Book / Journal / Comic)
* Create & edit items (dynamic form fields per type)
* Delete with optimistic UI updates
* Global Items context handles caching, optimistic create/update/delete
* TailwindCSS + DaisyUI for UI components

## Tech Stack

| Layer | Libraries |
|-------|-----------|
| Framework | React 19 + Vite |
| Routing | react-router-dom v7 |
| HTTP | axios |
| Styling | tailwindcss, daisyUI, clsx |
| State | React Context + Reducer |

## Project Structure

```
src/
	components/      # Reusable presentational components
	context/         # ItemsProvider and constants/metadata
	pages/           # Route pages (Dashboard, Items, Detail, Create/Edit)
	routers/         # AppRouter
	services/        # API abstraction (axios instance + items service)
```

## Environment Variables

Create a `.env` (or `.env.local`) file at the project root if you need to override defaults:

```
VITE_API_BASE_URL=https://bookshop-api-er7t.onrender.com/api
```

If omitted the above default is used.

## Getting Started

Install dependencies (includes Tailwind + DaisyUI):

```
npm install
```

Run development server (hot reload):

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### Lint (Static Analysis)

```bash
npm run lint
```
Checks all source files using ESLint (React hooks and refresh plugins included).

### Type Hints

The project is JavaScript; you can gradually add `// @ts-check` to files and install TypeScript if stronger checks are desired.

### Production Build

```bash
npm run build
```
Produces optimized assets in `dist/` (Tailwind purged). This implicitly validates Tailwind class usage and JSX syntax.

### Preview Production Build

```bash
npm run preview
```
Local static server to smoke test optimized output.

### Combined Quality Gate

```bash
npm run check
```
Runs `lint` then `build`. CI can rely on this single script.

### (Optional) Bundle Analysis

`npm run analyze` currently aliases a normal build; integrate tools like `rollup-plugin-visualizer` if size analysis is needed.

### API Health Quick Check

Before relying on backend during dev you can manually probe (PowerShell / CMD):

```bash
curl https://bookshop-api-er7t.onrender.com/api/items --silent --head | find "200"
```
If unreachable, the UI will show errors in the dashboard/items list.

## Items Domain Model

The UI treats an Item as a union of Book / Journal / Comic sharing base fields:

Base fields: itemId, title, author, category, publishYear, isbn, publisher, status, coverImage, description, location, addedDate

Additional per type:
* Book: edition, pageCount, language, genre
* Journal: issn, volume, issue, publicationFrequency
* Comic: series, volumeNumber, illustrator, colorType, targetAge

Form fields are generated dynamically from metadata in `context/itemsConstants.js`.

## Optimistic Updates

* Create: temporary `temp-<timestamp>` id inserted then replaced with API response.
* Update: local merge then rollback on failure.
* Delete: immediate removal then restored on failure.

## Extending

* Add authentication: include an interceptor injecting token to `api.js`.
* Pagination: extend `itemsService.list` with page/limit params and UI controls.
* Server filtering: pass query params (status, q, type) rather than client filtering (already partially wired via `refresh`).

## Scripts

| Script | Purpose |
|--------|---------|
| dev | Start Vite dev server (HMR) |
| lint | ESLint static analysis |
| build | Production build (minify, purge CSS) |
| preview | Serve `dist` locally |
| check | Run lint then build (quality gate) |
| analyze | Same as build (reserved for future bundle analysis) |

## Quality & Verification Checklist

| Check | Tool/Script | Purpose | Failure Impact |
|-------|-------------|---------|----------------|
| Lint | `npm run lint` | Code quality, React hook rules | Blocks merge if enforced in CI |
| Build | `npm run build` | Syntax, dependency resolution, Tailwind processing | Failing build prevents deployment |
| Check (composite) | `npm run check` | Ensures lint + build both succeed | Single gate for CI |
| Manual Runtime Smoke | `npm run dev` then navigate UI | Ensure routes/components render | Catch runtime edge cases early |
| API Availability | curl HEAD request | Detect backend downtime | Prevents confusion during front-end QA |

### Suggested CI Pipeline (GitHub Actions example pseudocode)

1. `npm ci`
2. `npm run check`
3. (optional) artifact upload of `dist/`

### Error Handling & Logging

* API layer logs errors to console with `[API ERROR]` prefix.
* UI surfaces request failures via `ErrorMessage` component.
* Optimistic actions roll back state on error.

### Adding Tests (Future)

Install testing libs:
```bash
npm i -D vitest @testing-library/react @testing-library/jest-dom
```
Add a `test` script (`vitest`) and create specs for context + components.

## License

MIT (adjust as needed).

---
Generated & scaffolded automatically. Improve as necessary for production usage.
