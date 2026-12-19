// Run with node --import tsx studio-dom-test.mjs from the full workspace.
// Use the workspace's jsdom dependency. This checks React events and token
// output without a rendering engine, layout measurements or network access.
import assert from "node:assert/strict"
import { createRequire } from "node:module"

const require = createRequire(
  new URL("../../../../packages/react/package.json", import.meta.url)
)
const { JSDOM } = require("jsdom")
const { window } = new JSDOM('<main id="app"></main>', {
  url: "http://localhost/artifact#studio",
  pretendToBeVisual: true,
})
for (const name of [
  "window",
  "document",
  "localStorage",
  "history",
  "location",
  "Event",
  "CustomEvent",
  "Node",
  "HTMLElement",
  "Element",
  "HTMLInputElement",
  "KeyboardEvent",
  "MouseEvent",
  "MutationObserver",
  "getComputedStyle",
  "requestAnimationFrame",
  "cancelAnimationFrame",
])
  globalThis[name] = window[name]
globalThis.IS_REACT_ACT_ENVIRONMENT = true
const media = Object.assign(new window.EventTarget(), { matches: false })
window.matchMedia = globalThis.matchMedia = () => media
const { act, createElement: h } = await import("react")
const { createRoot } = await import("react-dom/client")
const { Studio, useThemeEditor } = await import("./studio.tsx")
const { themeCSS, variables, formats, defaults, presets } = await import(
  "./theme.ts"
)
const { useColorMode, useStoredTheme, themeKey } = await import(
  "./stored-theme.ts"
)
function Editor() {
  const editor = useThemeEditor()
  const { dark, switchTheme } = useColorMode()
  const stored = useStoredTheme()
  return h(
    "div",
    { className: "am am-gallery", "data-dark": dark },
    h("style", null, themeCSS(editor.theme)),
    h("button", { id: "mode", onClick: switchTheme }, "Switch"),
    h("output", { id: "mirror" }, JSON.stringify(stored)),
    h(Studio, { initial: "Button", editor, dark })
  )
}
function find(selector) {
  const el = document.querySelector(selector)
  assert.ok(el, selector)
  return el
}
const read = () => JSON.parse(find("#mirror").textContent)
const click = async (selector) => act(() => find(selector).click())
const tab = async (name) =>
  act(() =>
    [...document.querySelectorAll(".am-tabs-studio button")]
      .find((el) => el.textContent === name)
      .click()
  )
const setValue = async (selector, value) =>
  act(() => {
    const el = find(selector)
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(el),
      "value"
    ).set.call(el, value)
    el.dispatchEvent(
      new window.Event(el.tagName === "SELECT" ? "change" : "input", {
        bubbles: true,
      })
    )
  })
const app = createRoot(find("#app"))
try {
  await act(() => app.render(h(Editor)))
  await setValue('[aria-label="Load theme"]', "02 / Blueprint")
  assert.deepEqual(read(), presets["02 / Blueprint"])
  await click('[aria-label="Undo"]')
  assert.deepEqual(read(), defaults)
  await click('[aria-label="Redo"]')
  await setValue("#setting-radius", "21")
  assert.equal(read().radius, 21)
  assert.match(find("#app style").textContent, /--control-radius: 10.5px/)
  await click("#mode")
  await setValue("#setting-accent", "#123456")
  assert.equal(read().dark.accent, "#123456")
  assert.notEqual(read().light.accent, "#123456")
  // Supply layout and computed custom properties that jsdom cannot resolve.
  const plays = []
  const indicators = [...document.querySelectorAll("[data-selection]")]
  for (const [i, el] of indicators.entries()) {
    el.getBoundingClientRect = () => ({ left: i * 90, width: 90, top: 0 })
    el.animate = (frames, options) => {
      const play = { frames, options, cancelled: false }
      plays.push(play)
      let finish
      const finished = new Promise((resolve) => {
        finish = resolve
      })
      return {
        finished,
        cancel() {
          play.cancelled = true
          finish()
        },
      }
    }
  }
  function applyMotion() {
    const tokens = variables(read(), true)
    for (const el of indicators)
      for (const key of ["motion", "ease-move", "reduced-motion"])
        el.style.setProperty("--" + key, tokens[key])
  }
  applyMotion()
  await tab("Typography")
  assert.equal(plays.length, 1)
  assert.match(plays[0].frames[0].transform, /translateX/)
  media.matches = true
  media.dispatchEvent(new Event("change"))
  assert.ok(plays[0].cancelled)
  media.matches = false
  await setValue("#setting-heading", "Georgia")
  assert.equal(read().heading, "Georgia")
  await tab("Dimensions")
  await act(() =>
    [...document.querySelectorAll(".am-density-presets button")]
      .find((el) => el.textContent === "Comfortable")
      .click()
  )
  assert.equal(read().height, 42)
  await tab("Motion")
  await setValue("#setting-speed", "200")
  assert.match(find("#app style").textContent, /--motion: 100ms/)
  await setValue("#setting-easing", "Linear")
  applyMotion()
  await tab("Typography")
  assert.equal(plays.at(-1).options.duration, 100)
  assert.equal(plays.at(-1).options.easing, "linear")
  await tab("Motion")
  await click("#setting-reduced")
  applyMotion()
  const count = plays.length
  assert.match(find("#app style").textContent, /--motion: 0ms/)
  await click('[aria-label="Duplicate theme"]')
  const saved = read()
  await tab("Export")
  assert.equal(plays.length, count)
  for (const [format, content] of Object.entries(formats(saved))) {
    await setValue('[aria-label="Export format"]', format)
    assert.equal(find('[aria-label="Theme source"]').value, content)
  }
  await setValue('[aria-label="Load theme"]', "01 / Carbon")
  await setValue('[aria-label="Load theme"]', "0")
  assert.deepEqual(read(), saved)
  await act(() => {
    localStorage.setItem(themeKey, JSON.stringify(defaults))
    window.dispatchEvent(new window.StorageEvent("storage", { key: themeKey }))
  })
  assert.equal(find('[aria-label="Undo"]').disabled, true)
  assert.deepEqual(read(), defaults)
  console.log(
    "Studio controls, preview CSS, undo/redo, dark palette, live mirror, saved themes, cross-tab reset and five exports passed."
  )
} finally {
  await act(() => app.unmount())
  window.close()
}
