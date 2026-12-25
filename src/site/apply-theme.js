// Apply the theme class to avoid a flash of the wrong theme
;(() => {
  let theme
  try {
    theme = localStorage.getItem("theme")
  } catch {
    // Fallback to system theme
  }
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  }
  document.documentElement.classList.add(theme)
})()
