// Accessing localStorage throws when storage is blocked (e.g. Safari with all cookies blocked)

export function getLocalStorageItem(key: string): string | null {
  if (typeof globalThis.window === "undefined") {
    return null
  }
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function setLocalStorageItem(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Not persisted
  }
}
