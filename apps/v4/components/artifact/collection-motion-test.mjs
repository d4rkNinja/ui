import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const p = await localPage(browser)
  const errors = []
  p.on("pageerror", (e) => errors.push(e.message))
  p.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  await p.setViewport({ width: 1440, height: 960 })
  await p.goto("http://localhost:4000/artifact#studio", {
    waitUntil: "networkidle2",
  })
  await p.waitForSelector(".am-studio")
  const motion = (selector) =>
    p.$$eval(selector, (nodes) =>
      nodes.flatMap((n) =>
        n.getAnimations().map((a) => a.effect.getTiming().duration)
      )
    )
  const settle = () =>
    p.evaluate(() =>
      Promise.allSettled(
        document
          .querySelector(".am-studio")
          .getAnimations({ subtree: true })
          .map((a) => a.finished)
      )
    )
  const scene = (value) => p.select('[aria-label="Preview scene"]', value)
  const device = (label) => p.click('[aria-label="' + label + ' preview"]')
  const controls = () =>
    p.$$eval(".am-tabs-studio button", (nodes) =>
      nodes.find((n) => n.innerText === "Motion").click()
    )
  await controls()
  await settle()
  await p.click(".am-motion-sample button")
  assert.ok((await motion(".am-motion-sample i")).length > 0, "meter response")
  await p.click(".am-motion-sample button")
  await settle()
  assert.equal(
    await p.$eval(".am-motion-sample output", (el) => el.textContent),
    "20%"
  )
  await device("Mobile")
  assert.ok((await motion(".am-preview")).includes(200), "preview transition")
  await device("Tablet")
  await device("Desktop")
  await settle()
  assert.equal(
    await p.$eval(".am-preview", (n) => getComputedStyle(n).transform),
    "none"
  )
  await scene("Register")
  await p.waitForSelector("th[aria-sort]")
  const button = ".am-preview th[aria-sort] button"
  const rows = ".am-preview tr[data-motion-id]"
  await settle()
  await p.click(button)
  assert.ok((await motion(rows)).length > 0, "translated rows")
  await settle()
  await p.focus(button)
  await p.keyboard.press("Enter")
  assert.equal((await motion(rows)).length, 0, "keyboard sort")
  const expander = ".am-data-name [aria-expanded]"
  await p.click(expander)
  assert.ok((await motion(expander + " svg")).length > 0, "disclosure")
  await p.waitForSelector(".am-record-detail")
  await scene("Kanban Board")
  await p.waitForSelector("[data-task]")
  const task = await p.$eval("[data-task]", (el) => el.dataset.task)
  const transfer = async (selector, type) =>
    p.$eval(
      selector,
      (el, t) =>
        el.dispatchEvent(
          new DragEvent(t, {
            bubbles: true,
            cancelable: true,
            dataTransfer: new DataTransfer(),
          })
        ),
      type
    )
  await transfer("[data-task]", "dragstart")
  await transfer(".am-ws-board>section:nth-of-type(2)", "dragover")
  await transfer(".am-ws-board>section:nth-of-type(2)", "drop")
  assert.ok(
    (await motion('[data-task="' + task + '"]')).length > 0,
    "card move"
  )
  await settle()
  await p.click("#setting-reduced")
  await device("Mobile")
  assert.equal((await motion(".am-preview")).length, 0)
  await p.click(".am-motion-sample button")
  assert.equal((await motion(".am-motion-sample i")).length, 0)
  await p.click("#setting-reduced")
  await p.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  await device("Desktop")
  assert.equal((await motion(".am-preview")).length, 0)
  await p.click('[data-route="components"]')
  await p.waitForSelector(".am-catalogue")
  assert.equal((await motion(".am-catalogue > section")).length, 0)
  await p.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "no-preference" },
  ])
  await p.click(".am-filter nav button:last-child")
  await p.waitForFunction(
    () => document.querySelectorAll(".am-catalogue > section").length === 15
  )
  assert.ok(
    (await motion(".am-catalogue > section")).length > 0,
    "filtered collection"
  )
  await p.click('[data-component="graphic-identity-card"] .am-caption')
  await p.waitForSelector(".am-proof .am-identity-slip")
  assert.equal(await p.$$eval(".am-hero", (nodes) => nodes.length), 1)
  assert.deepEqual(errors, [])
  console.log(
    "Motion checks passed for Studio, rapid reversals, sorting, disclosures, drag-and-drop and both reduced-motion controls."
  )
} finally {
  await browser.close()
}
