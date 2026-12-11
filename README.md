# CoMind web frontend

## Pages and routes

Main pages: `/dashboard`, `/projects` (applications), `/agent-studio`, `/agents`, `/templates`, and `/welcome` (landing page).

Application sections have their own URLs: `/projects/:id/plan`, `/preview`, `/requirements`, `/agents`, `/tests`, `/deploy`, `/code`, and `/activity` (each section uses the same `/projects/:id` prefix).

`/` redirects to `/dashboard`. Existing `/projects/:id?tab=...` links redirect to the corresponding section URL. Unknown URLs display a page-not-found screen.

## Vercel deployment

Set Vercel's Root Directory to this frontend directory (containing `package.json` and `vercel.json`). The configuration builds with `npm run build` and publishes `dist`.

`vercel.json` serves `index.html` for page URLs, allowing React Router to handle direct visits and refreshes. It also forwards `/api/*` to the CoMind backend before applying the page fallback. The default backend URL works without environment configuration; an optional `VITE_API_BASE_URL` override must include `/api`.

Redeploy after changing this configuration. Verify direct visits and refreshes on `/dashboard`, `/projects`, `/agent-studio`, `/agents`, and an existing `/projects/:id/plan` URL.
