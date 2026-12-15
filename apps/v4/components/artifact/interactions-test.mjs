import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const p = await localPage(browser)
  const errors = []
  p.on("pageerror", (e) => errors.push(e.message))
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text())
  })
  p.setDefaultTimeout(6000)
  await p.evaluateOnNewDocument(() => {
    let value = ""
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          value = text
        },
        readText: async () => value,
      },
    })
  })
  await p.setViewport({ width: 1280, height: 960 })
  await p.goto("http://localhost:4000/artifact#category/interactions", {
    waitUntil: "networkidle2",
  })
  const card = (name, target) =>
    '.am-catalogue [data-component="' + name + '"] ' + target
  const click = (selector) => p.locator(selector).click()
  const has = (selector, text) =>
    p.waitForFunction(
      (s, t) => document.querySelector(s)?.textContent.includes(t),
      {},
      selector,
      text
    )
  await p.waitForSelector(".am-ix-empty")
  assert.equal(await p.$$eval(".am-caption", (nodes) => nodes.length), 12)
  await click(".am-ix-empty button")
  await has(".am-ix-empty h3", "Collection created")
  await click(".am-ix-empty button")
  await has(".am-ix-empty h3", "Start a collection")
  await click('[aria-label="Next plate"]')
  await has(".am-ix-deck [aria-live]", "Interference")
  await click(card("gauge", "button.solid"))
  assert.equal(await p.$eval(".am-ix-gauge", (n) => n.ariaValueNow), "80")
  for (const selector of [".am-ix-compare input", ".am-ix-track input"]) {
    await p.focus(selector)
    const n = await p.$eval(selector, (el) => el.valueAsNumber)
    await p.keyboard.press("ArrowRight")
    assert.equal(await p.$eval(selector, (el) => el.valueAsNumber), n + 1)
  }
  await click(".am-ix-list button[aria-checked=false]")
  await has(".am-ix-list [role=status]", "2 / 4")
  await click('[aria-label="Add 20 copies"]')
  await has(".am-ix-total", "1,000")
  await click(card("copy-button", "button"))
  await has(".am-ix-copy", "Copied")
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    "PX-016-B"
  )
  await click(".am-ix-search button")
  await p.waitForSelector(".am-ix-search input:focus")
  await p.keyboard.type("XYZ")
  await has(card("expandable-search", "h3"), "No matching plates")
  await p.keyboard.press("Escape")
  await p.waitForSelector(".am-ix-search button:focus")
  await click(card("reaction-bar", "button"))
  await p.waitForSelector(card("reaction-bar", "button[aria-pressed=true]"))
  await click(".am-ix-hold")
  assert.ok(await p.$(".am-ix-hold"))
  await p.focus(".am-ix-hold")
  await p.keyboard.press("Enter")
  await p.keyboard.press("Escape")
  await p.keyboard.press("Enter")
  await p.keyboard.press("Enter")
  await has(card("hold-to-confirm", "button"), "Undo approval")
  await click(card("hold-to-confirm", "button"))
  await p.hover(".am-ix-hold")
  await p.mouse.down()
  await has(card("hold-to-confirm", "button"), "Undo approval")
  await p.mouse.up()
  await click(".am-ix-swipe .icon")
  await p.keyboard.press("Tab")
  await p.waitForSelector(".am-ix-swipe .solid:focus")
  await p.keyboard.press("Enter")
  await has(card("swipe-actions", "button"), "Undo")
  await click(card("swipe-actions", "button"))
  const box = await p.$eval(".am-ix-swipe", (el) => {
    const r = el.getBoundingClientRect()
    return [r.left, r.width, r.top + r.height / 2]
  })
  await p.mouse.move(box[0] + box[1] * 0.65, box[2])
  await p.mouse.down()
  await p.mouse.move(box[0] + box[1] * 0.1, box[2], { steps: 6 })
  await p.mouse.up()
  await p.waitForSelector(".am-ix-swipe [aria-expanded=true]")
  await p.evaluate(() => (location.hash = "studio/review-desk"))
  await p.waitForSelector(".am-ix-review")
  for (let i = 0; i < 3; i++) await click(".am-ix-review button.solid")
  await has(".am-ix-review h3", "All proofs approved")
  await click(".am-ix-review .am-ix-empty button")
  await p.waitForSelector(".am-ix-review .am-ix-deck")
  await p.evaluate(() => (location.hash = "data-table"))
  await p.waitForSelector(".am-records input[type=search]")
  await p.type(".am-records input[type=search]", "zzz")
  await click(".am-records .am-ix-empty button")
  await p.waitForSelector(".am-records input:focus")
  assert.equal(await p.$eval(".am-records input", (el) => el.value), "")
  assert.deepEqual(errors, [])
  console.log(
    "12 interaction demos, review workflow and data-table recovery passed."
  )
} finally {
  await browser.close()
}
