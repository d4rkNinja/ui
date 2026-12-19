// Use the workspace's jsdom dependency. This checks React events and token
// output without a rendering engine, layout measurements or network access.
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
export { act, h, createRoot, media, window }
