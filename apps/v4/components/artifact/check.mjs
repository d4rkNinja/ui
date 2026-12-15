import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const page = await localPage(browser)
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text())
  })
  await page.goto("http://localhost:4000/artifact", {
    waitUntil: "networkidle2",
  })
  await page.click('[data-route="compositions"]')
  await page.waitForSelector(".am-compositions")
  const count = await page.$$eval(".am-caption", (els) => els.length)
  assert.equal(count, 41)
  const click = (selector) => page.click(selector)
  const escape = async () => {
    await page.keyboard.press("Escape")
    await page.waitForSelector(".am-panel", { hidden: true })
  }
  const attribute = (selector, attr) =>
    page.$eval(selector, (el, key) => el.getAttribute(key), attr)
  await page.setViewport({ width: 1360, height: 900 })
  const signal = await page.$eval(".am-signal", (el) => ({
    value: el.querySelector("output").textContent,
    major: el.querySelectorAll(".am-ticks i:nth-child(5n+1)").length,
    dots: el.querySelectorAll(".am-screen circle").length,
    label: el.querySelector("label").innerText,
    border: getComputedStyle(el).borderWidth,
  }))
  assert.equal(signal.value, "64%")
  assert.equal(signal.major, 7)
  assert.equal(signal.dots, 96)
  assert.match(signal.label, /Live signal/)
  assert.equal(signal.border, "0px")
  await click(".am-lever")
  assert.equal(await attribute(".am-lever", "aria-checked"), "false")
  await page.focus(".am-thumb")
  await page.keyboard.press("ArrowRight")
  assert.equal(await attribute(".am-thumb", "aria-valuenow"), "65")
  await click(".am-analytics .am-directory")
  await page.waitForSelector(".am-option")
  await click(".am-option")
  await page.waitForFunction(() =>
    document
      .querySelector(".am-analytics .am-directory")
      .textContent.includes("7 days")
  )
  assert.equal(await page.$$eval(".am-points button", (els) => els.length), 7)
  const total = await page.$eval(".am-analytics strong", (el) => el.textContent)
  assert.equal(
    total,
    [401, 458, 428, 500, 550, 528, 610]
      .reduce((v, n) => v + n, 0)
      .toLocaleString("en-US")
  )
  await page.focus(".am-points button")
  await page.keyboard.press("ArrowRight")
  assert.match(
    await page.$eval(".am-trend output", (el) => el.textContent),
    /458/
  )
  await click(".am-caption")
  await page.waitForSelector(".am-panel")
  await escape()
  await page.keyboard.down("Control")
  await page.keyboard.press("k")
  await page.keyboard.up("Control")
  await page.waitForSelector("[cmdk-input]")
  await page.type("[cmdk-input]", "questionnaire")
  await page.keyboard.press("Enter")
  await page.waitForFunction(() =>
    document.activeElement
      ?.querySelector(".am-caption")
      ?.textContent.includes("Questionnaire")
  )
  await page.type(".am-ledger input", "graph")
  assert.equal(await page.$$eval(".am-ledger tbody tr", (els) => els.length), 1)
  await click(".am-ledger tbody button")
  assert.equal(await attribute(".am-ledger tbody tr", "data-selected"), "true")
  const check = async (selector, key, value) => {
    await page.focus(selector)
    await page.keyboard.press(key)
    assert.equal(await attribute(selector, "aria-valuenow"), value)
  }
  await check('[data-track="stepped"] .am-thumb', "ArrowRight", "25")
  await check('[data-track="continuous"] .am-thumb', "ArrowLeft", "4.4")
  await check('[data-track="range"] .am-thumb', "ArrowRight", "19")
  await page.type(".am-entry textarea", "Test")
  assert.equal(
    await page.$eval(
      ".am-entry textarea",
      (el) => getComputedStyle(el).backgroundImage
    ),
    "none"
  )
  await click('[aria-label="Show password"]')
  assert.equal(await attribute('[data-type="password"] input', "type"), "text")
  await click(".am-cal .rdp-button_next")
  assert.match(
    await page.$eval(".am-cal .rdp-month_caption", (el) => el.textContent),
    /July/
  )
  await page.type(".am-find input", "Vir")
  await page.waitForSelector(".am-popup:not([hidden] *) [role=option]", {
    visible: true,
  })
  await click(".am-popup:not([hidden] *) [role=option]")
  assert.equal(await page.$eval(".am-find input", (el) => el.value), "Viridian")
  await click(".am-draft .danger")
  await page.waitForSelector(".am-confirm .danger")
  await click(".am-confirm .danger")
  await page.waitForSelector(".am-draft .text")
  await click(".am-status button")
  assert.match(await page.$eval(".am-status", (el) => el.innerText), /Resume/)
  await click(".am-tabs button:nth-child(2)")
  assert.equal(
    await attribute(".am-tabs button:nth-child(2)", "aria-selected"),
    "true"
  )
  await click(".am-segments button:first-child")
  assert.equal(
    await attribute(".am-segments button:first-child", "aria-checked"),
    "true"
  )
  await click(".am-sidebar button")
  assert.equal(await attribute(".am-sidebar", "data-compact"), "true")
  await click(".am-chapter:nth-child(2) button")
  assert.equal(
    await attribute(".am-chapter:nth-child(2) button", "aria-expanded"),
    "true"
  )
  await click(".am-question .am-radio")
  await click(".am-question .solid")
  assert.match(
    await page.$eval(".am-question h3", (el) => el.textContent),
    /finish/
  )
  await page.type(".am-feed~form input:not([type=file])", "Plate 12")
  await page.keyboard.press("Enter")
  assert.match(await page.$eval(".am-feed", (el) => el.innerText), /Plate 12/)
  await click(".am-legend:nth-child(2)")
  assert.equal(
    await page.$eval(".am-bars output", (el) => el.textContent),
    "90%"
  )
  await click(".am-proofs .solid")
  await page.waitForSelector(".am-panel canvas")
  await escape()
  await click(".am-proofs .quiet")
  await page.waitForSelector(".am-panel.side")
  await escape()
  // Each proof trigger is the only child of its expandable wrapper, so
  // `button:last-child` matches all three and clicks the dialog. Target the
  // tray wrapper (the one with data-expandable="") instead.
  await click('.am-proofs .am-expandable[data-expandable=""] button')
  await page.waitForSelector(".am-tray")
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-tray", { hidden: true })
  await click(".am-contributor .quiet")
  await page.waitForSelector(".am-popup:not([hidden] *) h3")
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-popup:not([hidden] *)", { hidden: true })
  await page.click(".am-context", { button: "right" })
  await page.waitForSelector(".am-context-list")
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-context-list", { hidden: true })
  await click(".am-entry + .am-entry + button[type=submit]")
  await page.waitForSelector(".am-entry em[role=alert]")
  await page.type('[aria-label="Verification code"]', "123456")
  await page.waitForFunction(() =>
    document.querySelector(".am-toasts")?.innerText.includes("Code entered")
  )
  await click(".am-filter nav button:nth-child(3)")
  assert.ok(await page.$(".am-slider"))
  assert.equal(await page.$(".am-analytics"), null)
  await click(".am-filter nav button")
  await click('[aria-label="Toggle theme"]')
  assert.equal(await attribute(".am-gallery", "data-dark"), "true")
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  for (const width of [1440, 1201, 1031, 1024, 768, 701, 390, 320]) {
    await page.setViewport({ width, height: 860 })
    const overflow = await page.evaluate(() =>
      [document.documentElement, ...document.querySelectorAll(".am-cell")]
        .filter((el) => el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.parentElement?.id || "document")
    )
    assert.deepEqual(overflow, [], "Overflow at " + width + ": " + overflow)
  }
  assert.equal(
    await page.$eval(
      ".am-screen circle",
      (el) => getComputedStyle(el).transitionDuration
    ),
    "0s"
  )
  // Every published figure must also be usable in its independent preview.
  for (let i = 0; i < count; i++) {
    const trigger = "#artifact-" + i + " .am-caption"
    // Let the previous dialog restore focus before scrolling the next caption.
    if (i > 0)
      await page.waitForFunction(
        (n) =>
          document.activeElement ===
          document.querySelector("#artifact-" + n + " .am-caption"),
        {},
        i - 1
      )
    await page.$eval(trigger, (element) =>
      element.scrollIntoView({ block: "center" })
    )
    await page.locator(trigger).click()
    await page.waitForSelector(".am-panel [data-plate='" + (i + 1) + "']")
    assert.equal(
      await page.$eval(
        ".am-panel .am-cell",
        (el) => el.scrollWidth <= el.clientWidth + 2
      ),
      true,
      "Preview overflow: " + (i + 1)
    )
    await escape()
  }
  assert.deepEqual(errors, [])
  console.log("Artifact gallery checks passed")
} finally {
  await browser.close()
}
