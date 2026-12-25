;(() => {
  // Strip .html from the path (/career.html to /career) so the prerendered page matches a route
  const path = location.pathname.replace(/(\/index)?\.html$/, "") || "/"
  if (path !== location.pathname) {
    history.replaceState(null, "", path + location.search + location.hash)
  }

  // Apply the theme class to avoid a flash of the wrong theme
  let theme
  try {
    theme = localStorage.getItem("theme")
  } catch {
    // Fall through to system theme
  }
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  }
  document.documentElement.classList.add(theme)
})()
