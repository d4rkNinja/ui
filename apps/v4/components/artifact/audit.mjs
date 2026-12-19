import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"

import { checkDocuments } from "./documents-test.mjs"
import { checkForms } from "./forms-test.mjs"
import { checkLayers } from "./layers-test.mjs"
import { localPage } from "./local-page.mjs"
import { checkOverlays } from "./overlay-test.mjs"

const url = process.env.ARTIFACT_URL || "http://localhost:4000/artifact"
const modules = fileURLToPath(
  new URL("../../../../node_modules/.pnpm/", import.meta.url)
)
const axePath =
  modules +
  readdirSync(modules).find((s) => s.startsWith("axe-core@")) +
  "/node_modules/axe-core/axe.min.js"
const widths = [320, 375, 480, 600, 601, 701, 768, 901, 1024, 1031, 1440, 1920]
const mode = process.argv[2]
const snapshots = !mode || mode === "visual" || mode === "record"
// Keep rasterization consistent between visible and offscreen tiles.
const browser = await puppeteer.launch(
  snapshots
    ? {
        args: [
          "--disable-gpu",
          "--disable-partial-raster",
          "--disable-font-subpixel-positioning",
        ],
      }
    : {}
)
const errors = new Set()
const test = async (width = 1440) => {
  const page = await localPage(browser)
  page.setDefaultTimeout(8000)
  page.on("pageerror", (e) => errors.add(e.message))
  page.on("console", (m) => {
    if (m.type() === "error") errors.add(m.text().slice(0, 200))
  })
  await page.setViewport({ width, height: 850 })
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  // Keep the calendar's default month and today marker stable in snapshots.
  if (snapshots) {
    await page.evaluateOnNewDocument(() => {
      const Clock = Date
      const instant = new Clock(2026, 11, 13, 12).getTime()
      window.Date = class extends Clock {
        constructor(...args) {
          super(...(args.length ? args : [instant]))
        }
        static now() {
          return instant
        }
      }
    })
  }
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 })
  await page.evaluate(() => document.fonts.ready)
  return page
}
async function route(page, id) {
  await page.evaluate((hash) => {
    location.hash = hash
  }, id)
  await page.waitForSelector(
    {
      components: ".am-catalogue",
      foundations: ".am-sizing",
      proofs: ".am-proof",
      compositions: ".am-compositions",
    }[id]
  )
}
async function inspect(page, id, dark) {
  if (id !== "touch") await route(page, id)
  if (id === "proofs") {
    assert.equal(await page.$$eval(".am-proof", (els) => els.length), 174)
    assert.equal(
      await page.$$eval("section[data-variant]", (els) => els.length),
      309
    )
    for (const width of [260, 340, 480]) {
      const bad = await page.evaluate((w) => {
        const style = document.createElement("style")
        style.textContent =
          ".am-proof .am-grid{grid-template-columns: repeat(2," +
          w +
          "px)}.am-proof .am-grid>section{grid-column:auto}"
        document.head.append(style)
        const bad = [...document.querySelectorAll(".am-cell")]
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.closest("section")?.dataset.component)
        style.remove()
        return bad
      }, width)
      if (bad.length) errors.add("Parent " + width + " " + bad.join(","))
    }
  }
  for (const width of id === "touch" ? [320, 375, 480] : widths) {
    await page.setViewport({ width, height: 850, hasTouch: id === "touch" })
    const failures = await page.evaluate(() => {
      const errors = []
      for (const el of document.querySelectorAll(
        "html,.am-cell,.am-wrap,.am-sizing,.am-line,.am-panel,section[data-component],.am-btn,.am-directory,.am-caption,.am-stack,.am-input-group,.am-row"
      )) {
        if (
          el.scrollWidth > el.clientWidth + 2 &&
          el.clientWidth &&
          getComputedStyle(el).overflowX === "visible"
        ) {
          const section = el.closest("section")
          errors.push(
            [
              section?.dataset.component || section?.id,
              section?.dataset.variant,
              el.className,
              el.scrollWidth - el.clientWidth,
            ].join(" / ")
          )
        }
      }
      for (const form of document.querySelectorAll(".am-sizing form")) {
        const index = ["small", "medium", "large"].indexOf(form.dataset.size)
        const h = matchMedia("(pointer:coarse)").matches
          ? 44
          : [26, 30, 44][index]
        for (const row of form.querySelectorAll("[data-pair]")) {
          const coords = []
          for (const el of row.querySelectorAll(
            ".am-btn,.am-directory,.am-entry>span,.am-input-group"
          )) {
            const r = el.getBoundingClientRect(),
              s = getComputedStyle(el)
            const svg = el.querySelector("svg.lucide")
            if (
              r.height !== h ||
              parseFloat(s.fontSize) !== [11, 12, 13][index] ||
              (el.classList.contains("icon") && r.width !== h) ||
              (svg &&
                svg.getBoundingClientRect().width !== [12, 14, 16][index]) ||
              parseFloat(s.gap) !== [4, 4, 4][index]
            )
              errors.push(
                [
                  el.className,
                  h,
                  r.height,
                  r.width,
                  s.fontSize,
                  s.gap,
                  svg?.getBoundingClientRect().width,
                ].join("/")
              )
            coords.push(r.top)
          }
          if (
            innerWidth >= 768 &&
            Math.max(...coords) - Math.min(...coords) > 0.1
          )
            errors.push("Alignment " + row.dataset.pair + " " + coords)
        }
      }
      return errors
    })
    if (failures.length) errors.add([id, width, ...failures].join(" "))
    if ((width === 320 || width === 1440) && mode !== "layout") {
      const issues = await page.evaluate(async () =>
        (
          await window.axe.run(".am-gallery", {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.length,
          v.nodes
            .slice(0, 5)
            .map((n) => [n.target, n.failureSummary.slice(0, 155)]),
        ])
      )
      if (issues.length) {
        console.log(JSON.stringify([id, dark, width, issues]))
        errors.add("axe " + id + dark + width)
      }
    }
  }
  console.log(
    "Reviewed",
    id,
    dark ? "dark" : "light",
    await page.$$eval(".am-caption", (els) => els.length)
  )
}
async function checkPlates(page) {
  const section = (name) => 'section[data-component="' + name + '"] '
  const click = (name, selector) => page.click(section(name) + selector)
  await click("aspect-ratio", ".am-segments button:nth-child(3)")
  assert.match(
    await page.$eval(".am-ratio figcaption", (el) => el.innerText),
    /1:1/
  )
  await click("badge", "button")
  await page.waitForFunction(() =>
    document
      .querySelector("[data-component=badge]")
      .innerText.toLowerCase()
      .includes("published")
  )
  await click("calendar", ".rdp-button_next")
  await click("calendar", ".rdp-day_button")
  await click("card", "button")
  await page.waitForSelector(".am-panel canvas")
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-panel", { hidden: true })
  await page.focus(section("chart") + ".am-points button")
  await page.keyboard.press("ArrowRight")
  await page.waitForSelector(".am-trend output")
  await click("empty", "button")
  await page.waitForSelector(section("empty") + "canvas")
  await click("pagination", "[aria-label='Next page']")
  assert.match(
    await page.$eval(section("pagination") + "output", (el) => el.textContent),
    /02/
  )
  await click("table", "tbody button")
  await page.waitForSelector(".am-ledger tr[data-selected=true]")
  await click("breadcrumb", "a")
  await page.waitForSelector(".am-catalogue")
}
async function interactions() {
  for (const width of [320, 1440]) {
    const page = await test(width)
    for (const fn of [
      checkForms,
      checkDocuments,
      checkLayers,
      checkPlates,
    ].filter((fn) => !process.argv[3] || fn.name === process.argv[3])) {
      console.log(fn.name, width)
      await route(page, "proofs")
      try {
        await fn(page)
      } catch (e) {
        console.error(fn.name, width, e.message)
        errors.add(fn.name + " " + width + " " + e.stack)
        await page.reload({ waitUntil: "networkidle2", timeout: 30000 })
      }
      await route(page, "components")
    }
    await page.keyboard.down("Control")
    await page.keyboard.press("k")
    await page.keyboard.up("Control")
    await page.waitForSelector("[cmdk-input]")
    await page.type("[cmdk-input]", "input otp")
    await page.keyboard.press("Enter")
    await page.waitForSelector(".am-proof [data-component=input-otp]")
    await page.close()
  }
}
async function visuals(page) {
  const hashes = {}
  for (const width of [375, 1440]) {
    await page.setViewport({ width, height: 960 })
    for (const theme of ["light", "dark"]) {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.mouse.move(0, 0)
      await page.waitForSelector('[data-dark="' + (theme === "dark") + '"]')
      const snapshot = async () =>
        createHash("sha256")
          .update(await page.screenshot())
          .digest("hex")
      const a = await snapshot()
      assert.equal(a, await snapshot(), "Unstable " + width + " " + theme)
      hashes[width + theme] = a
      await page.click('[aria-label="Toggle theme"]')
    }
  }
  await route(page, "proofs")
  for (const width of [375, 1440]) {
    await page.setViewport({ width, height: 960, deviceScaleFactor: 1 })
    for (const theme of ["light", "dark"]) {
      await page.waitForSelector('[data-dark="' + (theme === "dark") + '"]')
      await page.mouse.move(0, 0)
      await page.evaluate(async () => {
        window.scrollTo(0, 0)
        await document.fonts.ready
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        )
      })
      const height = await page.evaluate(() => document.body.scrollHeight)
      const hash = createHash("sha256")
      for (let y = 0; y < height; y += 6000)
        hash.update(
          await page.screenshot({
            clip: { x: 0, y, width, height: Math.min(6000, height - y) },
          })
        )
      hashes["variants-" + width + theme] = hash.digest("hex")
      await page.click('[aria-label="Toggle theme"]')
    }
  }
  await page.setViewport({ width: 1440, height: 850, deviceScaleFactor: 1 })
  const file = new URL("visual-baseline.json", import.meta.url)
  if (mode === "record")
    writeFileSync(file, JSON.stringify(hashes, null, 2) + "\n")
  else assert.deepEqual(hashes, JSON.parse(readFileSync(file, "utf8")))
}
try {
  if (!mode || mode === "actions") await interactions()
  if (!mode || mode === "overlays") {
    const p = await test()
    await route(p, "proofs")
    await checkOverlays(p, widths)
    await p.close()
  }
  if (mode !== "actions" && mode !== "overlays") {
    const page = await test()
    if (!mode || ["record", "visual"].includes(mode)) await visuals(page)
    if (!["record", "visual"].includes(mode)) {
      await page.addScriptTag({ path: axePath })
      for (const dark of [false, true]) {
        for (const id of [
          "components",
          "foundations",
          "compositions",
          "proofs",
        ])
          await inspect(page, id, dark)
        await page.click('[aria-label="Toggle theme"]')
      }
      await page.setViewport({ width: 320, height: 850, hasTouch: true })
      await page.goto(url + "#components", {
        waitUntil: "networkidle2",
        timeout: 60000,
      })
      const picker = ".am-category [role=combobox]"
      await page.waitForSelector(picker, { visible: true })
      const total = await page.$$eval(
        ".am-catalogue > section",
        (els) => els.length
      )
      await page.click(picker)
      await page
        .waitForSelector('[role=option]:has-text("Forms")', {
          visible: true,
        })
        .catch(async () => {
          await page.evaluate(() => {
            const option = [...document.querySelectorAll("[role=option]")].find(
              (el) => el.textContent?.includes("Forms")
            )
            option?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
          })
        })
      await page.evaluate(() => {
        const option = [...document.querySelectorAll("[role=option]")].find(
          (el) => el.textContent?.includes("Forms")
        )
        option?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
      })
      await page.waitForFunction(() => location.hash === "#category/forms")
      await page.setViewport({ width: 1440, height: 850, hasTouch: true })
      await page.waitForSelector(".am-filter nav button[aria-pressed=true]", {
        visible: true,
      })
      assert.equal(
        await page.$eval(".am-filter nav button[aria-pressed=true]", (el) =>
          el.innerText.trim()
        ),
        "Forms"
      )
      await page.click(".am-filter nav button")
      await page.waitForFunction(
        (n) =>
          document.querySelectorAll(".am-catalogue > section").length === n,
        {},
        total
      )
      await route(page, "proofs")
      await page.setViewport({ width: 375, height: 850, hasTouch: true })
      await page.waitForSelector(".am-proof")
      await page.addScriptTag({ path: axePath })
      await route(page, "foundations")
      await inspect(page, "touch", false)
    }
  }
  assert.deepEqual([...errors], [])
  console.log("Artifact audit passed")
} finally {
  await browser.close()
}
