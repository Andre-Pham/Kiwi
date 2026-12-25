#### Clean URLs

React Router prerenders each page as `<page>/index.html`. GitHub Pages serves that at `/<page>/` (`/<page>` is redirected to it).

We apply the following steps so the trailing slash is no longer part of the path.

1. At build time, `buildEnd` in `react-router.config.ts` renames every `<page>/index.html` to `<page>.html`. This stops the trailing slash from being required in the path.
2. On page load, `src/site/strip-html.js` rewrites any `/<page>.html` to `/<page>` in the address bar. The router only has a route for `/<page>`, so without this the router would treat `/<page>.html` as an unknown page and redirect to `/`. That redirect breaks the page: the home page renders underneath the prerendered page that is already showing.
