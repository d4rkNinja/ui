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

const modeKey = "artifact-theme"
let fallback = false
function readMode() {
  try {
    return localStorage.getItem(modeKey) === "dark"
  } catch {
    return fallback
  }
}
function subscribeMode(refresh: () => void) {
  const unsubscribe = subscribe(refresh)
  window.addEventListener(modeKey, refresh)
  return () => {
    unsubscribe()
    window.removeEventListener(modeKey, refresh)
  }
}
export function useColorMode() {
  const dark = useSyncExternalStore(subscribeMode, readMode, () => false)
  function switchTheme() {
    fallback = !dark
    try {
      localStorage.setItem(modeKey, dark ? "light" : "dark")
    } catch {
      // Storage may be blocked in embedded previews.
    }
    window.dispatchEvent(new Event(modeKey))
  }
  return { dark, switchTheme }
}
