import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
const delay = (n) => new Promise((resolve) => setTimeout(resolve, n))
const cases = [
  ["dialog", "Form", "button", ".am-panel"],
  ["alert-dialog", "Discard", "button", ".am-confirm"],
  ["command", "Search", "button", ".am-palette"],
  ["sheet", "Plate", "button", ".am-panel.side"],
  ["drawer", "Format", "button", ".am-tray"],
  ["dropdown-menu", "Label", "button", ".am-menu"],
  ["menubar", "Workspace", "button", ".am-menulist"],
  ["context-menu", "Proof", "button", ".am-context-list"],
  ["select", "Register", "button", ".am-popup:not([hidden] *)"],
  ["combobox", "Search", "button", ".am-popup:not([hidden] *)"],
  ["calendar", "Popover", "button", ".am-popup:not([hidden] *)"],
  ["popover", "Details", "button", ".am-popup:not([hidden] *)"],
  ["hover-card", "Research", "button", ".am-profile"],
  ["tooltip", "Label", "button", ".am-hint"],
  ["navigation-menu", "Directory", "button", ".am-nav-layer"],
  ["toast", "Success", "button", ".am-toasts li"],
  ["sonner", "Warning", "button", "[data-sonner-toast]"],
]
// Sample the peak directly so checks do not depend on the machine's frame rate.
async function checkLabel(page, selector, key = false, reduced = false) {
  const result = await page.$eval(
    selector,
    (target, keyboard) => {
      const text = target.querySelector(".am-action-text")
      const bounds = () => JSON.stringify(target.getBoundingClientRect())
      const before = bounds()
      target.dispatchEvent(
        keyboard
          ? new KeyboardEvent("keydown", { key: " ", bubbles: true })
          : new PointerEvent("pointerdown", {
              button: 0,
              isPrimary: true,
              bubbles: true,
            })
      )
      const feedback = text.getAnimations()[0]
      if (!feedback) return null
      const duration = feedback.effect.getTiming().duration
      feedback.pause()
      feedback.currentTime = duration * 0.38
      const y = new DOMMatrix(getComputedStyle(text).transform).m42
      const opacity = Number(getComputedStyle(text).opacity)
      const stable =
        bounds() === before && getComputedStyle(target).scale === "none"
      target.dispatchEvent(
        new PointerEvent("pointerdown", { button: 0, isPrimary: true })
      )
      const next = text.getAnimations()[0]
      const continuous =
        next !== feedback &&
        Math.abs(new DOMMatrix(getComputedStyle(text).transform).m42 - y) < 0.01
      next.finish()
      return { duration, y, opacity, stable, continuous }
    },
    key
  )
  if (reduced) return assert.equal(result, null)
  assert.ok(result?.continuous, "Interrupted label snapped on " + selector)
  assert.ok(
    result && result.stable && result.duration >= 120 && result.duration <= 180,
    selector
  )
  assert.ok(
    result.y >= 1 &&
      result.y <= 2 &&
      result.opacity < 1 &&
      result.opacity >= 0.7,
    selector
  )
}

// The picker lives in the browser's shadow tree. Its transition events
// don't bubble to the select, so sample the rendered pseudo-element.
async function checkNativePicker(page) {
  const selector = '[data-component="native-select"] select'
  const enhanced = await page.$eval(selector, (el) => {
    if (getComputedStyle(el).appearance !== "base-select") return false
    window.pickerFrames = []
    const sample = () => {
      const style = getComputedStyle(el, "::picker(select)")
      const open = el.matches(":open")
      const alpha = Number(style.opacity)
      if (alpha > 0 && alpha < 1) window.pickerFrames.push(open)
      if (window.pickerFrames.length && !open && style.display === "none")
        window.pickerFinished = true
      else requestAnimationFrame(sample)
    }
    sample()
    return true
  })
  if (!enhanced) return
  await page.click(selector)
  await page.waitForSelector(selector + ":open")
  await delay(300)
  await page.mouse.click(2, 2)
  await page.waitForFunction(() => window.pickerFinished)
  const phases = await page.evaluate(() => [...new Set(window.pickerFrames)])
  assert.deepEqual(phases, [true, false])
  console.log("Native picker entrance and dismissal passed")
}

try {
  const page = await localPage(browser)
  page.setDefaultTimeout(4500)
  const issues = []
  page.on("pageerror", (e) => issues.push(e.message))
  await page.setViewport({ width: 1360, height: 840 })
  await page.goto("http://localhost:4000/artifact#proofs", {
    waitUntil: "networkidle2",
    timeout: 60000,
  })
  await page.waitForSelector(".am-proof")
  const actions = '[data-component="button"][data-variant="Actions"]'
  await checkLabel(page, actions + " .text")
  await page.click(actions + " .text")
  assert.equal(
    await page.$eval(actions + " output", (el) => el.textContent),
    "6 plates"
  )
  await checkLabel(page, actions + " .quiet", true)
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  // Wait for the preceding real click to finish before checking the next press.
  await page.waitForFunction(
    (s) => document.querySelector(s).getAnimations().length === 0,
    {},
    actions + " .text .am-action-text"
  )
  await checkLabel(page, actions + " .text", false, true)
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "no-preference" },
  ])
  if (!process.argv[2] || process.argv.includes("native-select"))
    await checkNativePicker(page)
  await page.evaluate(() => {
    for (const type of [
      "transitionrun",
      "transitionend",
      "animationstart",
      "animationend",
    ])
      document.addEventListener(
        type,
        (e) => {
          if (!e.target.matches(window.observed || "body")) return
          const { events, phase } = window
          events.push([type, e.propertyName || e.animationName, phase])
          // Base UI can detach the element before transitionend bubbles.
          // Check the solid slide for edge panels and the fade elsewhere.
          const property = e.target.matches(".am-tray, .am-panel.side")
            ? "transform"
            : "opacity"
          if (type === "transitionrun" && e.propertyName === property) {
            const transition = e.target
              .getAnimations()
              .find((a) => a.transitionProperty === property)
            transition?.finished.then(
              () => events.push(["finished", property, phase]),
              () => events.push(["cancelled", property, phase])
            )
          }
        },
        true
      )
  })
  for (const [name, variant, button, panel] of cases) {
    if (process.argv[2] && !process.argv.slice(2).includes(name)) continue
    const trigger =
      'section[data-component="' +
      name +
      '"][data-variant="' +
      variant +
      '"] ' +
      button
    await page.mouse.move(0, 0)
    await page.$eval(trigger, (el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    await page.evaluate((s) => {
      window.observed = s
      window.events = []
      window.phase = "enter"
    }, panel)
    if (name === "tooltip" || name === "hover-card") await page.hover(trigger)
    else
      await page.click(trigger, {
        button: name === "context-menu" ? "right" : "left",
      })
    await page.waitForSelector(panel, { visible: true })
    await delay(350)
    const info = await page.$eval(panel, (el) => [
      el.dataset.side,
      el.dataset.state,
      getComputedStyle(el).transformOrigin,
      getComputedStyle(el).transitionDuration,
    ])
    if (["dropdown-menu", "context-menu", "menubar"].includes(name))
      await checkLabel(page, panel + " .am-option")
    await page.evaluate(() => (window.phase = "exit"))
    if (name === "toast" || name === "sonner")
      await page.click(panel + " button")
    else {
      await page.keyboard.press("Escape")
      await page.mouse.move(0, 0)
    }
    await page.waitForSelector(panel, { hidden: true })
    const events = await page.evaluate(() => window.events)
    console.log(
      name,
      info.join(" "),
      ...["enter", "exit"].map(
        (p) =>
          events
            .filter((e) => e[2] === p && e[0] === "transitionrun")
            .map((e) => e[1])
            .join("+") || "NONE"
      )
    )
    for (const phase of ["enter", "exit"])
      if (
        !events.some(
          ([type, prop, p]) =>
            (type === "finished" || type === "transitionend") &&
            prop ===
              (["sheet", "drawer"].includes(name) ? "transform" : "opacity") &&
            p === phase
        )
      )
        issues.push(name + " " + phase + " " + JSON.stringify(events))
  }
  assert.deepEqual(issues, [])
} finally {
  await browser.close()
}
