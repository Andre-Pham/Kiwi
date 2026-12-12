import {
  assertUnreachable,
  getLocalStorageItem,
  setLocalStorageItem,
} from "@/utils"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

interface ThemeProviderState {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => undefined,
  toggleTheme: () => undefined,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = getLocalStorageItem(storageKey)
    if (stored === "dark" || stored === "light" || stored === "system") {
      return stored
    }
    return defaultTheme
  })

  useEffect(() => {
    const root = globalThis.document.documentElement
    root.classList.remove("light", "dark")
    if (theme === "system") {
      const systemTheme = globalThis.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"
      root.classList.add(systemTheme)
      return
    }
    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme: (newTheme: Theme) => {
      setLocalStorageItem(storageKey, newTheme)
      setTheme(newTheme)
    },
    toggleTheme: () => {
      let newTheme: Theme
      switch (theme) {
        case "dark":
          newTheme = "light"
          break
        case "light":
          newTheme = "dark"
          break
        case "system":
          const systemTheme = globalThis.matchMedia(
            "(prefers-color-scheme: dark)",
          ).matches
            ? "dark"
            : "light"
          newTheme = systemTheme === "dark" ? "light" : "dark"
          break
        default:
          assertUnreachable(theme)
      }
      setLocalStorageItem(storageKey, newTheme)
      setTheme(newTheme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeProviderContext)
  if (context === initialState) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
