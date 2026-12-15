"use client"

import { useMemo, useSyncExternalStore } from "react"

import { defaults, parseTheme } from "./theme"

export const themeKey = "pixelcn:theme:1"
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh)
  return () => window.removeEventListener("storage", refresh)
}
function read() {
  try {
    return localStorage.getItem(themeKey)
  } catch {
    return null
  }
}
export function useStoredTheme() {
  const source = useSyncExternalStore(subscribe, read, () => null)
  return useMemo(() => {
    if (source)
      try {
        return parseTheme(JSON.parse(source))
      } catch {
        return defaults
      }
    return defaults
  }, [source])
}
