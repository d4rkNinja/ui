"use client"

import { useMemo, useSyncExternalStore } from "react"

import { activeTheme, colorMode, readTheme } from "./theme-storage"

export { themeKey } from "./theme-storage"

export function useStoredValue(slot: typeof activeTheme) {
  return useSyncExternalStore(slot.subscribe, slot.read, () => null)
}

export function useStoredTheme() {
  const source = useStoredValue(activeTheme)
  return useMemo(() => readTheme(source), [source])
}

export function useColorMode() {
  const dark = useStoredValue(colorMode) === "dark"
  function switchTheme() {
    colorMode.write(dark ? "light" : "dark")
  }
  return { dark, switchTheme }
}
