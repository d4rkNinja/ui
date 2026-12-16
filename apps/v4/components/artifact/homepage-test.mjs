import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const page = await localPage(browser)
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  await page.setViewport({ width: 1344, height: 800 })
  await page.goto("http://localhost:4000/", { waitUntil: "networkidle2" })
  await page.waitForSelector(".mp-proof")
  const meter = ".mp-samples [role=meter]"
  await page.click(".mp-samples .am-segments button:nth-child(2)")
  await page.waitForSelector(meter + '[aria-label="Gloss / Ink"]')
  await page.click(".mp-samples [role=switch]")
  await page.waitForSelector(meter + '[aria-valuenow="0"]')
  await page.click(".mp-samples [role=switch]")
  await page.focus(".mp-samples [role=slider]")
  await page.keyboard.press("ArrowRight")
  await page.waitForSelector(meter + '[aria-valuenow="65"]')
  const playback = ".mp-playback"
  if (await page.$(playback)) {
    await page.click(playback)
    await page.waitForSelector('[aria-label="Play animation"]')
    await page.click(playback)
    await page.waitForSelector('[aria-label="Pause animation"]')
  }
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  await page.waitForSelector(".mp-rings", { hidden: true })
  await page.emulateMediaFeatures([])
  const sun = () =>
    page.$eval(".mp-proof circle", (el) => el.getAttribute("cx"))
  const initialX = await sun()
  await page.$eval(".mp-proof .am-pr-field", (el) => el.focus())
  await page.keyboard.press("ArrowRight")
  assert.notEqual(await sun(), initialX)
  await page.click(".mp-modes button:nth-child(2)")
  await page.waitForSelector(
    '.mp-modes button:nth-child(2)[aria-pressed="true"]'
  )
  await page.click('[aria-label="Invert paper"]')
  await page.waitForSelector('.mp-proof[data-night="true"]')
  await page.click('[aria-label="Reset print"]')
  assert.equal(await sun(), initialX)

  for (const [trigger, surface] of [
    ['#overlay_demos [aria-haspopup="menu"]', ".am-menu"],
    ['#overlay_demos [aria-haspopup="dialog"]', ".am-panel.side"],
  ]) {
    await page.click(trigger)
    await page.waitForSelector(surface, { visible: true })
    await page.keyboard.press("Escape")
    await page.waitForSelector(surface, { hidden: true })
  }
  await page.click('#lifecycle_accessibility [role="switch"]')
  await page.click('.mp-life-stage [aria-haspopup="dialog"]')
  await page.waitForSelector(".am-panel")
  assert.equal(
    await page.$eval(
      ".am-panel",
      (el) => getComputedStyle(el).transitionDuration
    ),
    "0s"
  )
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-panel", { hidden: true })

  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewport({ width, height: 800 })
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
      String(width)
    )
  }
  await page.click(".mp-nav-toggle")
  await page.click('#mp-links[data-open="true"] [href="#motion_foundation"]')
  await page.waitForSelector('#mp-links[data-open="false"]')
  await page.click("#overlay_demos .am-flex .solid")
  await page.waitForSelector(".am-sonner [data-sonner-toast]")
  await page.click("#overlay_demos .am-flex .quiet")
  await page.waitForSelector(".am-sonner [data-sonner-toast]", { hidden: true })
  // Compare actual rendered values across both routes, including Studio overrides.
  const palette = (selector) =>
    page.$eval(selector, (el) => {
      const css = getComputedStyle(el)
      return [
        el.dataset.dark,
        css.backgroundColor,
        css.color,
        css.fontFamily,
        css.getPropertyValue("--coral").trim(),
      ]
    })
  await page.click(".mp-mode")
  await page.waitForSelector('.motion-page[data-dark="true"]')
  const night = await palette(".motion-page")
  await page.goto("http://localhost:4000/artifact#studio", {
    waitUntil: "networkidle2",
  })
  await page.waitForSelector('.am-gallery[data-dark="true"]')
  assert.deepEqual(await palette(".am-gallery"), night)
  await page.click('[aria-label="Toggle theme"]')
  await page.select('[aria-label="Load theme"]', "02 / Blueprint")
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector(".am-gallery"))
        .getPropertyValue("--coral")
        .trim() === "#466dff"
  )
  const custom = await palette(".am-gallery")
  await page.goto("http://localhost:4000/", { waitUntil: "networkidle2" })
  assert.deepEqual(await palette(".motion-page"), custom)
  assert.equal((await palette(".am"))[4], custom[4])
  assert.deepEqual(errors, [])
  console.log(
    "Homepage print, navigation, overlay demos and responsive layouts passed"
  )
} finally {
  await browser.close()
}
