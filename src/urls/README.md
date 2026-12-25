#### Clean URLs

React Router prerenders each page as `<page>/index.html`. GitHub Pages serves that at `/<page>/` (`/<page>` is redirected to it).

We apply the following steps so the trailing slash is no longer part of the path.

1. At build time, `build-end.ts` renames every `<page>/index.html` to `<page>.html`. This stops the trailing slash from being required in the path.
2. On page load, `strip-html.js` rewrites any `/<page>.html` to `/<page>` in the address bar. The router only has a route for `/<page>`, so without this the router would treat `/<page>.html` as an unknown page and redirect to `/`. That redirect breaks the page: the home page renders underneath the prerendered page that is already showing.

#### Unknown paths

GitHub Pages serves `404.html` for any path with no matching file.

We apply the following steps so unknown paths redirect to `/`.

1. At build time, `build-end.ts` copies the app shell `__spa-fallback.html` to `404.html`, so the router's catch-all route redirects to `/`.
2. On page load without JavaScript, the router never runs, so the above redirect can't happen. `HydrateFallback` in `src/root.tsx` covers this case. React Router only renders it into the app shell, so its `<noscript>` redirect to `/` exists in `404.html` and in none of the real pages.
