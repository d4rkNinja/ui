// Run with node --import tsx theme-storage-test.mjs.
import assert from "node:assert/strict"

import {
  activeTheme,
  appendTheme,
  colorMode,
  library,
  readLibrary,
  readTheme,
  saveTheme,
  themeKey,
} from "./theme-storage.ts"
import { defaults, formats, parseTheme, presets } from "./theme.ts"

const memory = new Map()
let rejectWrites = false
globalThis.window = Object.assign(new EventTarget(), {
  localStorage: {
    getItem: (key) => memory.get(key) ?? null,
    setItem(key, value) {
      if (rejectWrites) throw Error("Storage unavailable")
      memory.set(key, value)
    },
  },
})
function storageChanged(key) {
  window.dispatchEvent(Object.assign(new Event("storage"), { key }))
}

const next = presets["02 / Blueprint"]
const notifications = []
const unsubscribe = activeTheme.subscribe(() =>
  notifications.push(activeTheme.read())
)
const source = JSON.stringify(next)
assert.ok(activeTheme.write(source))
assert.equal(memory.get(themeKey), source)
assert.deepEqual(notifications, [source])
assert.deepEqual(readTheme(activeTheme.read()), next)
assert.deepEqual(readTheme("{"), defaults)
assert.deepEqual(readTheme(formats(next)["Design tokens"]), next)
assert.throws(() => parseTheme({ preset: { radius: 9 } }))

rejectWrites = true
assert.equal(activeTheme.write(JSON.stringify(defaults)), false)
assert.deepEqual(readTheme(activeTheme.read()), defaults)
assert.equal(colorMode.write("dark"), false)
assert.equal(colorMode.read(), "dark")
storageChanged("another-key")
assert.equal(notifications.length, 2)
storageChanged(themeKey)
assert.equal(activeTheme.read(), source)
memory.clear()
storageChanged(null)
assert.equal(activeTheme.read(), null)
unsubscribe()
storageChanged(themeKey)
assert.equal(notifications.length, 4)
const stopMode = colorMode.subscribe(() => {})
storageChanged("artifact-theme")
assert.equal(colorMode.read(), null)
stopMode()

assert.match(saveTheme("Draft", defaults, false).message, /only in this tab/)
assert.equal(readLibrary(library.read()).saved[0].name, "Draft")
rejectWrites = false
assert.equal(saveTheme("Draft", next, true).title, "Draft 1")
assert.equal(saveTheme("Draft", next, true).title, "Draft 2")
assert.equal(saveTheme("Draft", next, false).title, "Draft")
assert.equal(readLibrary(library.read()).saved.length, 3)
const damaged = { name: "Incomplete", theme: {} }
const intact = { name: "Old", theme: defaults, extension: "keep" }
library.write(JSON.stringify([damaged, intact]))
saveTheme("New", next, false)
assert.deepEqual(readLibrary(library.read()).unreadable, [damaged])
assert.deepEqual(JSON.parse(library.read())[0], intact)
library.write("broken")
assert.match(saveTheme("Draft", next, false).message, /could not be read/)
assert.equal(library.read(), "broken")

let history = appendTheme({ items: [defaults], at: 0 }, next)
history = { ...history, at: 0 }
assert.equal(appendTheme(history, defaults), history)
const replacement = { ...defaults, radius: 6 }
history = appendTheme(history, replacement)
assert.deepEqual(history.items, [defaults, replacement])
for (let i = 0; i < 120; i++)
  history = appendTheme(history, i % 2 ? defaults : next)
assert.equal(history.items.length, 100)
assert.equal(history.at, 99)
console.log(
  "Theme history, same-window and cross-tab updates, save, duplicate, corruption and fallback checks passed."
)
