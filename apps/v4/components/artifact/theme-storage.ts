import { defaults, parseTheme, type Theme } from "./theme"

export const themeKey = "pixelcn:theme:1"

// Storage events only reach other documents. Publish local writes to all
// subscribers too, including when storage permits reads but rejects writes.
function slot(key: string) {
  let temporary: string | undefined
  function read() {
    if (temporary !== undefined) return temporary
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  }
  function subscribe(refresh: () => void) {
    function receive(event: StorageEvent) {
      if (event.key !== key && event.key !== null) return
      temporary = undefined
      refresh()
    }
    window.addEventListener("storage", receive)
    window.addEventListener(key, refresh)
    return () => {
      window.removeEventListener("storage", receive)
      window.removeEventListener(key, refresh)
    }
  }
  function write(value: string) {
    try {
      window.localStorage.setItem(key, value)
      temporary = undefined
    } catch {
      temporary = value
    }
    window.dispatchEvent(new Event(key))
    return temporary === undefined
  }
  return { read, write, subscribe }
}

export const activeTheme = slot(themeKey)
export const colorMode = slot("artifact-theme")
export const library = slot(themeKey + ":saved")

export function readTheme(source: string | null) {
  try {
    return source === null ? defaults : parseTheme(JSON.parse(source))
  } catch {
    return defaults
  }
}

type Saved = { name: string; theme: Theme; raw: unknown }

export function readLibrary(source: string | null) {
  const saved: Saved[] = []
  const unreadable: unknown[] = []
  let rows: unknown
  try {
    rows = JSON.parse(source ?? "[]")
  } catch {
    rows = null
  }
  if (!Array.isArray(rows)) {
    return {
      saved,
      unreadable,
      error: "Saved themes could not be read. Export your preset instead.",
    }
  }
  for (const row of rows) {
    try {
      if (typeof row?.name !== "string") throw Error()
      saved.push({ name: row.name, theme: parseTheme(row.theme), raw: row })
    } catch {
      unreadable.push(row)
    }
  }
  return { saved, unreadable, error: "" }
}

export function saveTheme(name: string, theme: Theme, duplicate: boolean) {
  // Read again on save so an edit in another window cannot be dropped by
  // a stale React render. Never replace malformed JSON with an empty list.
  const { saved, unreadable, error } = readLibrary(library.read())
  if (error) return { title: name, message: error }
  let title = name.trim() || "Untitled"
  if (duplicate) {
    let i = 1
    while (saved.some((s) => s.name === title + " " + i)) i++
    title += " " + i
  }
  const next = [
    ...saved.filter((s) => s.name !== title).map((s) => s.raw),
    { name: title, theme },
    ...unreadable,
  ]
  const persisted = library.write(JSON.stringify(next))
  return {
    title,
    message: persisted
      ? "Saved " + title
      : "Saved only in this tab. Download a preset to keep it.",
  }
}

export type History = { items: Theme[]; at: number }

export function appendTheme(history: History, next: Theme) {
  if (JSON.stringify(next) === JSON.stringify(history.items[history.at]))
    return history
  const items = [...history.items.slice(0, history.at + 1), next].slice(-100)
  return { items, at: items.length - 1 }
}
