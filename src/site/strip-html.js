// Strip .html from the path so the prerendered page matches a route
;(() => {
  const path = location.pathname.replace(/(\/index)?\.html$/, "") || "/"
  if (path !== location.pathname) {
    history.replaceState(null, "", path + location.search + location.hash)
  }
})()
