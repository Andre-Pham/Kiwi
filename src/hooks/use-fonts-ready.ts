import { useLayoutEffect, useState } from "react"

export function useFontsReady() {
  const [fontsReady, setFontsReady] = useState(false)

  useLayoutEffect(() => {
    // Force layout so any fonts the new DOM needs start loading before checking status
    void document.body.offsetHeight

    if (document.fonts.status === "loaded") {
      setFontsReady(true)
      return
    }

    let cancelled = false

    void document.fonts.ready.then(() => {
      if (!cancelled) {
        setFontsReady(true)
      }
    })

    return () => {
      cancelled = true
    }
  }, [])

  return fontsReady
}
