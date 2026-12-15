import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const require = createRequire(import.meta.url)
const port = 4198
const server = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    cwd: fileURLToPath(new URL("../../", import.meta.url)),
    windowsHide: true,
    stdio: "inherit",
  }
)
const browser = await puppeteer.launch()
const delay = (ms) => new Promise((r) => setTimeout(r, ms))
const url = "http://127.0.0.1:" + port + "/artifact"
try {
  for (let n = 0; n < 40; n++) {
    if (server.exitCode !== null) throw Error("Production server failed")
    if (
      await fetch(url)
        .then((r) => r.ok)
        .catch(() => false)
    )
      break
    await delay(250)
  }
  const page = await localPage(browser)
  page.setDefaultTimeout(8000)
  await page.setViewport({ width: 1280, height: 800 })
  await page.goto(url + "#foundations", {
    waitUntil: "networkidle2",
    timeout: 30000,
  })
  await page.waitForSelector(".am-motion-examples")
  const go = async (name, selector) => {
    await page.evaluate((n) => {
      location.hash = n
    }, name)
    await page.waitForSelector(selector)
  }
  await go("menubar", ".am-proof .am-menubar")
  await page.click(".am-menubar button")
  await page.waitForSelector(".am-menulist [aria-haspopup=menu]")
  await page.hover(".am-menulist [aria-haspopup=menu]")
  await page.waitForSelector(".am-submenu")
  assert.ok(
    ["left", "right"].includes(
      await page.$eval(".am-submenu", (el) => el.dataset.side)
    )
  )
  await page.keyboard.press("ArrowLeft")
  await page.waitForSelector(".am-submenu", { hidden: true })
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-menulist", { hidden: true })
  await go("toast", "[data-component=toast]")
  const toast = "[data-component=toast] .am-btn"
  await page.click(toast)
  await page.waitForSelector(".am-toasts li")
  await delay(250)
  await page.click(toast)
  await page.waitForFunction(
    () => document.querySelectorAll(".am-toasts li").length === 2
  )
  await page.waitForFunction(
    () => document.querySelector(".am-toasts li>div").getAnimations().length > 0
  )
  await page.click(".am-toasts button")
  await page.waitForFunction(
    () => document.querySelectorAll(".am-toasts li").length === 1
  )
  // A fifth active notice must give the oldest one a real exit.
  await page.evaluate(() => {
    window.oldest = document.querySelector(".am-toasts li")
    window.oldest.addEventListener("transitionrun", (event) => {
      if (
        event.propertyName === "opacity" &&
        window.oldest.dataset.state === "closed"
      )
        window.retiring = getComputedStyle(window.oldest).pointerEvents
    })
  })
  for (let n = 0; n < 4; n++) await page.click(toast)
  await page.waitForFunction(() => !window.oldest.isConnected)
  assert.equal(await page.evaluate(() => window.retiring), "none")
  assert.equal(await page.$$eval(".am-toasts li", (els) => els.length), 4)
  await go("dialog", "[data-component=dialog]")
  const trigger = "[data-component=dialog] .am-btn"
  await page.click(trigger)
  await page.waitForSelector(".am-panel")
  await page.keyboard.press("Tab")
  assert.ok(await page.$(".am-panel :focus"))
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-panel", { hidden: true })
  await page.waitForSelector(trigger + ":focus")
  await page.click(trigger)
  await page.waitForSelector(".am-panel :focus")
  // Exercise outside dismissal during the entrance after Radix installs
  // its document listener on the next task.
  await page.waitForFunction(() => {
    const veil = document.elementFromPoint(8, 8)
    return (
      veil?.matches(".am-veil") && Number(getComputedStyle(veil).opacity) > 0
    )
  })
  await page.mouse.click(8, 8)
  await page.waitForSelector(".am-panel", { hidden: true })
  await page.waitForSelector(trigger + ":focus")
  await page.keyboard.down("Control")
  await page.keyboard.press("k")
  await page.keyboard.up("Control")
  await page.waitForSelector(".am-palette")
  await page.waitForSelector(".am-palette input:focus")
  assert.ok(
    await page.$eval(".am-palette", (el) =>
      el.getAnimations().every((a) => a.transitionProperty === "opacity")
    )
  )
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-palette", { hidden: true })
  await go("popover", "[data-component=popover]")
  const pop = "[data-component=popover] button"
  // Force both a vertical flip and horizontal collision adjustment.
  await page.$eval(pop, async (button) => {
    // A transformed preview temporarily establishes a containing block
    // for fixed descendants. Place the fixture against the viewport.
    const preview = button.closest(".am-cell")
    await Promise.allSettled(preview.getAnimations().map((a) => a.finished))
    Object.assign(button.style, {
      position: "fixed",
      bottom: "10px",
      right: "10px",
      zIndex: "10",
    })
  })
  await page.click(pop)
  await page.waitForSelector(".am-popup")
  await page.evaluate(async (s) => {
    const btn = document.querySelector(s)
    for (let i = 0; i < 4; i++) {
      btn.click()
      await new Promise((r) => setTimeout(r, 40))
    }
  }, pop)
  await delay(300)
  assert.equal(await page.$$eval(".am-popup", (els) => els.length), 1)
  const alignment = await page.$eval(pop, (button) => {
    const surface = document.querySelector(".am-popup")
    const trigger = button.getBoundingClientRect()
    const origin = parseFloat(getComputedStyle(surface).transformOrigin)
    const x = surface.getBoundingClientRect().left + origin
    return {
      side: surface.dataset.side,
      offset: Math.abs(x - trigger.left - trigger.width / 2),
    }
  })
  assert.equal(alignment.side, "top")
  assert.ok(alignment.offset < 1, JSON.stringify(alignment))
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-popup", { hidden: true })
  console.log(
    "Nested menu, stack overflow, focus trap, outside click, Escape, shortcut, collision and rapid reversal passed"
  )
  await go("components", ".am-catalogue")
  await page.waitForSelector("[data-component=drawer]")
  await page.evaluate(() =>
    document
      .querySelector("[data-component=drawer]")
      .scrollIntoView({ block: "center" })
  )
  const trace = join(tmpdir(), "artifact-motion-trace.json")
  const client = await page.createCDPSession()
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 })
  await page.tracing.start({
    path: trace,
    categories: ["devtools.timeline", "blink.user_timing", "cc", "animation"],
  })
  for (const [name, panel] of [
    ["drawer", ".am-tray"],
    ["dialog", ".am-panel"],
    ["dropdown-menu", ".am-menu"],
  ]) {
    const selector = '[data-component="' + name + '"] button'
    await page.$eval(selector, (el) => el.scrollIntoView({ block: "center" }))
    await delay(300)
    const report = await page.evaluate(
      async ([selector, panel]) => {
        const frames = []
        let active = true
        const sample = (stamp) => {
          if (active) {
            frames.push(stamp)
            requestAnimationFrame(sample)
          }
        }
        const begin = performance.now()
        const trigger = document.querySelector(selector)
        if (panel === ".am-menu")
          trigger.dispatchEvent(
            new PointerEvent("pointerdown", {
              bubbles: true,
              button: 0,
              pointerType: "mouse",
            })
          )
        else trigger.click()
        const node = await new Promise((resolve, reject) => {
          const check = () => {
            const el = document.querySelector(panel)
            if (el) resolve(el)
            else if (performance.now() - begin > 3000) reject(Error(panel))
            else requestAnimationFrame(check)
          }
          check()
        })
        const ready = performance.now()
        requestAnimationFrame(sample)
        await new Promise((r) => setTimeout(r, 380))
        active = false
        const times = frames
          .slice(1)
          .map((v, i) => v - frames[i])
          .sort((a, b) => a - b)
        return {
          mounted: Math.round(ready - begin),
          samples: times.length,
          median: times[Math.floor(times.length / 2)]?.toFixed(1),
          longFrames: times.filter((x) => x > 25).length,
          settled: getComputedStyle(node).opacity,
        }
      },
      [selector, panel]
    )
    console.log("4x CPU", name, report)
    assert.equal(report.settled, "1")
    await page.keyboard.press("Escape")
    await page.waitForSelector(panel, { hidden: true })
  }
  await page.tracing.stop()
  console.log("Trace", trace)
  await client.send("Emulation.setCPUThrottlingRate", { rate: 1 })
  await page.setViewport({
    width: 375,
    height: 740,
    isMobile: true,
    hasTouch: true,
  })
  await go("drawer", "[data-component=drawer] button")
  for (const value of ["no-preference", "reduce"]) {
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value }])
    await page.tap("[data-component=drawer] button")
    await page.waitForSelector(".am-tray", { visible: true })
    const duration = await page.$eval(".am-tray", (el) =>
      parseFloat(getComputedStyle(el).transitionDuration)
    )
    assert.equal(duration > 0, value === "no-preference")
    await delay(310)
    await page.touchscreen.tap(12, 12)
    await page.waitForSelector(".am-tray", { hidden: true })
  }
  console.log("Touch drawer and reduced motion passed")
} finally {
  server.kill()
  await browser.close()
}
