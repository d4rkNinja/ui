import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const input = root + "schedule-fixture.jsx"
const { output } = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "error",
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "schedule-fixture",
      resolveId(id) {
        if (id === input) return id
      },
      load(id) {
        if (id === input)
          return `
import {createRoot} from "react-dom/client"
import {scheduleSpecs} from "./schedule-spec"
import "./artifact.css"
import "./schedule.css"
createRoot(document.querySelector("main")).render(Object.entries(scheduleSpecs).map(([name,spec])=>
<section key={name} id={name.replaceAll(" ","")}>{Object.values(spec.variants)}</section>))
`
      },
    },
  ],
  build: {
    write: false,
    cssCodeSplit: false,
    rollupOptions: {
      input,
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
})
const browser = await puppeteer.launch()
try {
  const p = await browser.newPage()
  p.setDefaultTimeout(4000)
  const errors = []
  p.on("pageerror", (e) => errors.push(e.message))
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text())
  })
  await p.setViewport({ width: 1280, height: 960 })
  await p.setContent(
    '<!doctype html><style>*{box-sizing:border-box;margin:0;padding:0}button,input,select{color:inherit;font:inherit;border:0;background:none}main{background:var(--paper)}section{container-type:inline-size;padding-block:1em}</style><main class="am"></main>'
  )
  await p.addStyleTag({
    content: output.find((o) => o.fileName.endsWith(".css")).source,
  })
  await p.addScriptTag({ content: output.find((o) => o.type === "chunk").code })
  await p.waitForSelector("#StudioCalendar")
  const screen = "#StudioCalendar "
  const click = async (selector) => p.locator(screen + selector).click()
  const contains = (selector, text) =>
    p.waitForFunction(
      (s, t) => document.querySelector(s)?.textContent.includes(t),
      {},
      screen + selector,
      text
    )
  const size = async (width) =>
    p.$eval(
      "main",
      (n, w) => {
        n.style.width = w + "px"
      },
      width
    )
  const check = async () => {
    const failures = await p.$$eval(
      "main>section,main .am-sc-row,main .am-sc-month,main .am-sc-pair,main .am-sc-slots,main .am-sc-days,main .am-sc-dial",
      (nodes) =>
        nodes
          .filter((n) => n.scrollWidth > n.clientWidth + 2)
          .map((n) => [
            n.closest("section").id,
            n.className,
            n.scrollWidth,
            n.clientWidth,
          ])
    )
    assert.deepEqual(failures, [])
  }
  if (process.env.SCHEDULE_PREVIEW)
    await (
      await p.$(screen.trim())
    ).screenshot({ path: process.env.SCHEDULE_PREVIEW })
  for (const dark of [true, false]) {
    await p.$eval("main", (el, d) => (el.dataset.dark = String(d)), dark)
    for (const w of [185, 220, 280, 320, 600, 800, 1240]) {
      await size(w)
      await check()
    }
  }
  await p.focus("#TimeDial [role=slider]")
  await p.keyboard.press("ArrowDown")
  await p.waitForSelector('#TimeDial [aria-valuetext="13:00"]')
  await p.keyboard.press("End")
  await p.waitForSelector('#TimeDial [aria-valuetext="17:30"]')
  const r = await p.$eval("#TimeDial [role=slider]", (n) => {
    n.scrollIntoView()
    const r = n.getBoundingClientRect()
    return [r.x + r.width / 2, r.y + r.height * 0.07]
  })
  await p.mouse.click(...r)
  await p.waitForSelector('#TimeDial [aria-valuetext="13:00"]')
  await p.click('#DateReel [aria-label="Next week"]')
  await p.waitForSelector(
    '#DateReel button[aria-pressed=true][aria-label*="22 Dec"]'
  )
  await p.focus("#DateReel .am-sc-days button")
  await p.keyboard.press("ArrowLeft")
  await p.waitForSelector(
    '#DateReel button[aria-pressed=true][aria-label*="20 Dec"]'
  )
  await p.click("#AvailabilitySlots button:first-child")
  await p.waitForSelector(
    "#AvailabilitySlots button:first-child[aria-pressed=true]"
  )
  assert.ok(await p.$("#AvailabilitySlots button:nth-child(2):disabled"))
  await p.type("#BookingForm input[placeholder]", "Test booking")
  await p.click("#BookingForm [type=submit]")
  await p.waitForSelector("#BookingForm .am-sc-agenda")
  await p.click("#BookingForm .am-btn")
  await p.waitForSelector("#BookingForm form")
  const selectedDay = screen + ".am-sc-month button[aria-pressed=true]"
  await p.focus(selectedDay)
  await p.keyboard.press("ArrowDown")
  await p.waitForSelector(selectedDay + ':focus[aria-label*="22 Dec"]')
  await p.keyboard.press("ArrowUp")
  await p.waitForSelector(selectedDay + ':focus[aria-label*="15 Dec"]')
  await click('[aria-label="Next month"]')
  await contains("h3", "January 2027")
  await click('[aria-label="Previous month"]')
  await contains("h3", "December 2026")
  await click(".am-sc-views button:nth-child(2)")
  await click(".am-sc-days button:nth-child(2)")
  await contains(".am-sc-events", "Atlas binding")
  await click(".am-sc-agenda .am-btn")
  await p.type(screen + "input[placeholder]", "River delta")
  await p.focus(screen + "[role=slider]")
  await p.keyboard.press("ArrowRight")
  await contains(".am-sc-book [role=status]", "Time unavailable")
  assert.ok(await p.$(screen + "[type=submit]:disabled"))
  await p.select(screen + "select", "90")
  await click(".am-sc-slots button:nth-child(18)")
  await contains(".am-sc-book [role=status]", "16:30")
  await size(220)
  await check()
  await click("[type=submit]")
  await contains(".am-sc-events", "River delta")
  await check()
  await click(".am-sc-events button:last-child")
  await p.type(screen + "input[placeholder]", " II")
  await click("[type=submit]")
  await contains(".am-sc-events", "River delta II")
  await click(".am-sc-events button:last-child")
  await click('[aria-label="Delete booking"]')
  await click(".am-sc-book .danger")
  await contains("footer", "Booking deleted")
  assert.equal(
    await p.$$eval(screen + ".am-sc-events button", (el) => el.length),
    3
  )
  await p.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  assert.equal(
    await p.$eval(
      ".am-sc-dial g",
      (n) => getComputedStyle(n).transitionDuration
    ),
    "0s"
  )
  assert.deepEqual(errors, [])
  console.log(
    "Schedule suite passed. Verified 185–1240px, both palettes, keyboard, pointer, reduced motion and booking CRUD."
  )
} finally {
  await browser.close()
}
