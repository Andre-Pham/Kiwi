#### Unknown paths

GitHub Pages serves `404.html` for any path with no matching file.

We apply the following steps so unknown paths redirect to `/`.

1. At build time, `buildEnd` in `react-router.config.ts` renames the app shell `__spa-fallback.html` to `404.html`, so the router's catch-all route redirects to `/`.
2. On page load without JavaScript, the router never runs, so the above redirect can't happen. `HydrateFallback` in `src/root.tsx` covers this case. React Router only renders it into the app shell, so its `<noscript>` redirect to `/` exists in `404.html` and in none of the real pages.
