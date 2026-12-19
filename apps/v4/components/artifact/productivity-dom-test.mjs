import assert from "node:assert/strict"

import { act, createRoot, h, window } from "./dom-setup.mjs"

for (const name of [
  "NodeFilter",
  "HTMLTextAreaElement",
  "HTMLButtonElement",
  "DocumentFragment",
  "SVGElement",
])
  globalThis[name] = window[name]
globalThis.ResizeObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
}
const { workspaceSpecs } = await import("./workspace-spec.tsx")
const { productivitySpecs } = await import("./productivity-spec.tsx")
const { formSpecs } = await import("./forms-spec.tsx")
const specs = { ...formSpecs, ...workspaceSpecs, ...productivitySpecs }
const app = createRoot(document.querySelector("#app"))
const all = (s) => Array.from(document.querySelectorAll(s))
function get(s) {
  const node = document.querySelector(s)
  assert.ok(node, s)
  return node
}
const show = (name, i = 0) =>
  act(async () =>
    app.render(
      h(
        "div",
        { key: name + i, className: "am" },
        Object.values(specs[name].variants)[i]
      )
    )
  )
const click = (s) => act(async () => get(s).click())
const button = (t) =>
  act(async () => {
    const b = all("button").find((el) => el.textContent.trim() === t)
    assert.ok(b, t)
    b.click()
  })
const set = (s, value) =>
  act(async () => {
    const el = get(s)
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(el),
      "value"
    ).set.call(el, value)
    el.dispatchEvent(
      new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })
    )
  })
async function drag(source, destination, files) {
  const dataTransfer = files ?? {
    types: [],
    setData(type) {
      this.types.push(type)
    },
  }
  for (const [type, target] of [
    ["dragstart", source],
    ["dragover", destination],
    ["drop", destination],
    ["dragend", source],
  ]) {
    if (target)
      await act(async () =>
        target.dispatchEvent(
          Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
            dataTransfer,
          })
        )
      )
  }
}
const list = ".am-file-line"
const field = ".am-facet-editor select"
const results = () => all(".am-project-list li").length
try {
  await show("File Explorer")
  await click('[aria-label="Toggle Plates"]')
  await drag(get(list + " button"), all(".am-folder-line")[2])
  assert.match(
    get(".am-explorer small[role=status]").textContent,
    /outside this branch/
  )
  await drag(all(list + " button:first-child")[2], all(list)[1])
  assert.equal(all(list).length, 2)
  await click(".am-file-line:nth-of-type(3) button")
  assert.ok(get('[aria-label="Move Catalogue.csv"]'))
  await click('[aria-label="Move Catalogue.csv"]')
  await set(".am-file-editor select", "@")
  await click('[aria-label="Up one folder"]')
  assert.equal(all(list).length, 3)
  await drag(get(list + " button"), all(list)[1])
  assert.equal(all(list).length, 2)
  await click(list + " button")
  assert.equal(all(list).length, 2)
  await click('[aria-label="Move Plates"]')
  assert.equal(all(".am-file-editor option").length, 2)
  await button("Cancel")
  await button("New folder")
  await set(".am-file-editor input", "Proofs")
  await button("Create")
  assert.equal(all(list).length, 3)
  const file = new window.File(["draft"], "Draft.txt")
  const batches = [[{ isFile: true, file: (resolve) => resolve(file) }], []]
  await drag(null, get(".am-ws-files"), {
    types: ["Files"],
    items: [
      {
        kind: "file",
        webkitGetAsEntry: () => ({
          name: "Notes",
          createReader: () => ({
            readEntries: (resolve) => resolve(batches.shift()),
          }),
        }),
      },
    ],
  })
  await click(list + ":last-child button")
  assert.match(get(list).textContent, /Draft.txt/)
  await show("Notification Center")
  await click('[aria-label="Dismiss Sea wall"]')
  assert.equal(all("[data-read]").length, 3)
  await button("Undo")
  await button("Unread (2)")
  assert.equal(all("[data-read]").length, 2)
  await click('[aria-label="Mark all as read"]')
  assert.match(get(".am-ws-inbox p").textContent, /caught up/)
  await button("Unread (0)")
  await set("input[type=search]", "sea")
  assert.equal(all("[data-read]").length, 1)
  await show("Filter Bar")
  await button("Filters")
  await set("input[type=date]", "2026-05-12")
  await set(".am-facet-values .am-entry:last-child input", "2026-06-01")
  assert.equal(results(), 3)
  await set(field, "stage")
  await click('[aria-label="Proof"]')
  assert.equal(results(), 1)
  await click('[aria-label="Draft"]')
  assert.equal(results(), 2)
  await set(field, "copies")
  await set("input[type=number]", "100")
  assert.equal(results(), 1)
  await button("Clear all")
  await set(field, "batch")
  await button("Short run")
  assert.equal(results(), 2)
  await set(field, "rush")
  await set(".am-facet-values select", "true")
  assert.equal(results(), 1)
  await set("input[type=search]", "North")
  assert.equal(results(), 0)
  await button("Clear all")
  assert.equal(results(), 5)
  await show("Switch")
  const [lever, dependent] = all('[role="switch"]')
  assert.deepEqual(
    all(".am-lever:first-of-type [data-choice]")
      .slice(0, 2)
      .map((node) => node.textContent),
    ["On", "Off"]
  )
  lever.getBoundingClientRect = () => ({ left: 0, width: 80 })
  const tap = (x) =>
    act(async () =>
      lever.dispatchEvent(
        new MouseEvent("click", {
          clientX: x,
          detail: 1,
          bubbles: true,
          cancelable: true,
        })
      )
    )
  await tap(20)
  assert.equal(lever.getAttribute("aria-checked"), "true")
  await tap(60)
  assert.equal(dependent.disabled, true)
  await tap(60)
  assert.equal(lever.getAttribute("aria-checked"), "false")
  await act(async () => lever.click())
  assert.equal(dependent.disabled, false)
  await show("Expandable Screen")
  const card = get(".am-expand-card")
  card.getBoundingClientRect = () => ({
    top: 20,
    left: 15,
    right: 200,
    bottom: 110,
    width: 185,
    height: 90,
  })
  card.style.borderRadius = "13px"
  await click(".am-expand-card")
  assert.match(
    get("[role=dialog]").style.getPropertyValue("--screen-origin"),
    /20px .*15px round/
  )
  const beforeRotation = card.getBoundingClientRect()
  card.getBoundingClientRect = () => ({ ...beforeRotation, top: 55 })
  card.style.borderRadius = "0px"
  await act(async () => {
    window.dispatchEvent(new Event("resize"))
    await new Promise((resolve) => window.requestAnimationFrame(resolve))
  })
  assert.match(
    get("[role=dialog]").style.getPropertyValue("--screen-origin"),
    /55px .*round 0px/
  )
  assert.ok(get("[role=dialog] input"))
  await act(async () =>
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
    )
  )
  assert.equal(all("[role=dialog]").length, 0)
  await show("Expandable Screen", 1)
  await button("Write a note")
  await set("textarea", "In progress")
  await click('[aria-label="Close expanded screen"]')
  await button("Resume draft")
  assert.equal(get("textarea").value, "In progress")
  await button("Done")
  assert.equal(all("[role=dialog]").length, 0)
  console.log(
    "Switch selection, rotation, file/folder moves, cycle prevention, folder imports, inbox undo, combined filters, dialog geometry, Escape and draft retention passed."
  )
} finally {
  await act(async () => app.unmount())
  window.close()
}
