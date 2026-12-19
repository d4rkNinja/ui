import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

// Assert the changing part itself, independent of button or preview feedback.
const interactions = [
  ["switch", ".am-lever", ".am-lever > span", "translate"],
  ["checkbox", ".am-tick:nth-of-type(1)", ".am-tick i", "background-color"],
  [
    "radio-group",
    ".am-radio[aria-checked=false]",
    ".am-radio > span",
    "clip-path",
  ],
  ["toggle", ".am-toggle", ".am-toggle", "clip-path"],
  ["toggle-group", ".am-segments button", ".am-segment-face", "clip-path"],
  ["input", ".am-swap", ".am-swap svg", "opacity"],
  [
    "aspect-ratio",
    ".am-segments button:nth-child(2)",
    "[data-radix-aspect-ratio-wrapper]",
    "padding-bottom",
  ],
  ["calendar", ".rdp-button_next", ".rdp-month_grid", "opacity"],
  ["table", "th button:not(.am-tick)", "th button svg", "transform"],
  [
    "pagination",
    ".am-pages button:nth-child(3)",
    ".am-pages button",
    "clip-path",
  ],
  ["tabs", ".am-tabs button:nth-child(2)", "[role=tabpanel]", "opacity"],
  ["sidebar", ".am-sidebar > button", ".am-rail-label", "opacity"],
  ["accordion", ".am-chapter button", ".am-disclosure", "grid-template-rows"],
  ["collapsible", ".am-fold button", ".am-disclosure", "grid-template-rows"],
  ["message", "button", ".am-disclosure", "grid-template-rows"],
  ["marker", "button", ".am-disclosure", "grid-template-rows"],
  ["direction", "button", ".am-dir-preview svg", "transform"],
  ["separator", "button", ".am-divider", "opacity"],
  ["item", "button", ".am-swap svg", "opacity"],
  ["progress", ".am-btn:last-child", ".am-track > div", "transform"],
  ["trace", "summary", "details", "transform"],
  ["bubble", "button", ".am-bubble", "background-color"],
  ["skeleton", "button", ".am-optical", "opacity"],
  ["spinner", "button", ".am-optical", "opacity"],
  ["attachment", "button", ".am-file-record", "opacity"],
  ["empty", "button", ".am-print", "clip-path"],
  ["carousel", ".am-btn:last-child", "figcaption", "opacity"],
]
const browser = await puppeteer.launch()
try {
  const page = await localPage(browser)
  const failures = []
  page.on("pageerror", (error) => failures.push(error.message))
  await page.setViewport({ width: 1360, height: 880 })
  await page.goto("http://localhost:4000/artifact#proofs", {
    waitUntil: "networkidle2",
  })
  await page.waitForSelector(".am-proof")
  const catalogue = await page.$$eval(".am-proof", (items) =>
    items.map((item) => ({
      name: item.querySelector("[data-component]").dataset.component,
      variants: Array.from(
        item.querySelectorAll("[data-variant][data-component]"),
        (section) => section.dataset.variant
      ),
    }))
  )
  assert.equal(catalogue.length, 174)
  const expected = catalogue.flatMap(({ name, variants }) =>
    variants.map((variant) => name + "/" + variant)
  )
  assert.equal(expected.length, 309)
  await page.evaluate(() => {
    window.arrivals = new Set()
    document.addEventListener(
      "transitionrun",
      (event) => {
        if (
          event.propertyName !== "opacity" ||
          !event.target.matches("[data-detail] .am-cell")
        )
          return
        const section = event.target.closest("section[data-component]")
        window.arrivals.add(
          section.dataset.component + "/" + section.dataset.variant
        )
      },
      true
    )
  })
  for (const { name } of catalogue) {
    await page.evaluate((id) => {
      location.hash = id
    }, name)
    await page.waitForSelector('[data-detail] [data-component="' + name + '"]')
    await page.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done))
        )
    )
  }
  assert.deepEqual(
    await page.evaluate(() => Array.from(window.arrivals).sort()),
    expected.sort()
  )
  console.log("All 174 detail pages and 309 preview entrances checked")
  await page.evaluate(() => {
    location.hash = "proofs"
  })
  await page.waitForFunction(
    () => document.querySelectorAll(".am-proof").length === 174
  )
  for (const reduced of [false, true]) {
    await page.emulateMediaFeatures([
      {
        name: "prefers-reduced-motion",
        value: reduced ? "reduce" : "no-preference",
      },
    ])
    if (reduced) await page.reload({ waitUntil: "networkidle2" })
    await page.waitForSelector(".am-proof")
    await page.evaluate(() => {
      document.addEventListener(
        "transitionrun",
        (e) => {
          if (window.watch && e.target.matches(window.watch))
            window.changes.push(e.propertyName)
        },
        true
      )
    })
    for (const [name, trigger, target, property] of interactions) {
      const root = '[data-component="' + name + '"]:first-child '
      await page.$eval(root + trigger, (el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      await page.evaluate((selector) => {
        window.watch = selector
        window.changes = []
      }, root + target)
      await page.click(root + trigger)
      if (name === "trace" && !reduced) {
        // Chromium doesn't bubble transition events from ::details-content.
        await page.waitForFunction(
          (s) => {
            if (!CSS.supports("interpolate-size: allow-keywords")) return true
            const alpha = Number(
              getComputedStyle(document.querySelector(s), "::details-content")
                .opacity
            )
            return alpha > 0 && alpha < 1
          },
          { timeout: 1500 },
          root + target
        )
      }
      await new Promise((resolve) => setTimeout(resolve, 150))
      const changes = await page.evaluate(() => window.changes)
      if (reduced ? changes.length : !changes.includes(property))
        failures.push({ name, property, reduced, changes })
    }
    console.log(
      interactions.length,
      reduced ? "reduced" : "animated",
      "interactions checked"
    )
  }
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
}
