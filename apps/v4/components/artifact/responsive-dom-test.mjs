import assert from "node:assert/strict"

import { act, createRoot, h, window } from "./dom-setup.mjs"

const observers = new Map()
globalThis.ResizeObserver = window.ResizeObserver = class {
  constructor(callback) {
    this.callback = callback
  }
  observe(el) {
    observers.set(this, el)
  }
  disconnect() {
    observers.delete(this)
  }
}
const { advancedDataSpecs } = await import("./advanced-data-spec.tsx")
const app = createRoot(document.querySelector("#app"))
const all = (s) => [...document.querySelectorAll(s)]
const get = (s) => {
  const found = document.querySelector(s)
  assert.ok(found, s)
  return found
}
const click = async (s) => act(async () => get(s).click())
const button = async (text) =>
  act(async () => {
    const el = all("button").find((b) => b.textContent === text)
    assert.ok(el, text)
    el.click()
  })
const show = async (name) =>
  act(async () =>
    app.render(
      h(
        "div",
        { key: name, className: "am" },
        Object.values(advancedDataSpecs[name].variants)[0]
      )
    )
  )
const width = async (w, layout) => {
  await act(async () => {
    const node = get(".am-records")
    node.style.fontSize = "12px"
    for (const [observer, el] of observers)
      if (el === node) observer.callback([{ contentRect: { width: w } }])
  })
  assert.equal(get(".am-records").dataset.layout, layout)
}
const search = async (value) =>
  act(async () => {
    const el = get("input[type=search]")
    Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    ).set.call(el, value)
    el.dispatchEvent(new Event("input", { bubbles: true }))
  })
const select = async (label, value) =>
  act(async () => {
    // Our Directory is Base UI Select: open the trigger, click the option.
    const trigger = all("[role=combobox]").find((s) =>
      s.getAttribute("aria-label")?.includes(label)
    )
    assert.ok(trigger, label)
    trigger.click()
    const option = all("[role=option]").find((o) =>
      o.textContent?.trim().startsWith(value)
    )
    assert.ok(option, label + " -> " + value)
    option.click()
  })
try {
  await show("Data Table")
  await width(1150, "table")
  await click('[aria-label="Select Tidewatch"]')
  await click('[aria-label="Details for Tidewatch"]')
  await width(630, "compact")
  await width(355, "cards")
  assert.equal(all("article").length, 4)
  assert.equal(get('article[aria-label="Tidewatch"]').dataset.checked, "true")
  assert.match(get(".am-record-detail").textContent, /120 copies/)
  await select("Rows per page", "8")
  // Supply positions and the Web Animations API for the card reorder.
  globalThis.innerHeight = 1000
  const host = get(".am-records")
  host.style.setProperty("--motion", "160ms")
  host.style.setProperty("--ease-enter", "linear")
  const plays = []
  for (const card of all("article")) {
    card.getBoundingClientRect = () => {
      const y = all("article").indexOf(card) * 80
      return { x: 0, y, top: y, bottom: y + 80 }
    }
    card.animate = (frames, options) => {
      plays.push({ frames, options })
      return { finished: Promise.resolve(), cancel() {} }
    }
  }
  await select("Sort by", "Copies")
  assert.ok(plays.length > 0)
  assert.equal(plays[0].options.duration, 160)
  assert.equal(plays[0].options.easing, "linear")
  assert.equal(plays[0].frames.at(-1).transform, "none")
  assert.equal(get("article").getAttribute("aria-label"), "North wall")
  await click('[aria-label="Reverse sort"]')
  await width(1150, "table")
  assert.equal(all("tbody tr[data-checked]").length, 8)
  assert.match(get("tbody tr").textContent, /Solar index/)
  await button("Pin selected")
  assert.ok(get('[aria-label="Unpin Tidewatch"]'))
  assert.equal(all(".am-selection-bar").length, 0)
  await show("Tree Table")
  await width(1100, "table")
  await button("Expand all")
  assert.equal(all("tbody tr[data-checked]").length, 11)
  await width(360, "cards")
  await button("Collapse all")
  assert.equal(all("article").length, 3)
  await search("Solar")
  assert.equal(all("article").length, 2)
  await show("Grouped Table")
  await width(1150, "table")
  assert.equal(all(".am-section-toggle").length, 3)
  assert.match(get(".am-section-toggle").textContent, /480 copies/)
  await click(".am-section-toggle")
  await width(350, "cards")
  assert.equal(all("article").length, 5)
  await search("Baltic")
  assert.match(get(".am-section-toggle").textContent, /80 copies/)
  await search("")
  await select("Groups per page", "1")
  await click('[aria-label="Next page"]')
  assert.match(get(".am-section-toggle").textContent, /Cotton/)
  await show("Tree Picker")
  assert.equal(
    get('[aria-label="Select Proof"]').getAttribute("aria-checked"),
    "mixed"
  )
  await search("Solar")
  await click('[aria-label="Select Ready"]')
  await search("")
  await click(".am-section-toggle")
  assert.equal(
    get('[aria-label="Select Solar index"]').getAttribute("aria-checked"),
    "true"
  )
  assert.equal(
    get('[aria-label="Select Tidewatch"]').getAttribute("aria-checked"),
    "false"
  )
  await show("Blog Grid")
  await button("Process")
  assert.equal(all("article").length, 1)
  await button("Read article")
  assert.match(get(".am-post-body").textContent, /daylight/)
  await button("Show less")
  await button("All posts")
  assert.equal(all("article").length, 3)
  console.log(
    "Responsive layouts, selection, sorting, paging, expansion, grouped totals, tree filtering and article controls passed."
  )
} finally {
  await act(async () => app.unmount())
  window.close()
}
