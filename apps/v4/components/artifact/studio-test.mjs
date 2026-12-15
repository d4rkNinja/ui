import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const p = await localPage(browser)
  const errors = []
  p.on("pageerror", (e) => errors.push(e.message))
  await p.setViewport({ width: 1300, height: 900 })
  await p.goto("http://localhost:4000/artifact#studio", {
    waitUntil: "networkidle2",
  })
  await p.waitForSelector(".am-studio")
  const click = (label) => p.click('[aria-label="' + label + '"]')
  const tab = async (name) =>
    p.$$eval(
      ".am-tabs-studio button",
      (nodes, k) => nodes.find((n) => n.innerText === k).click(),
      name
    )
  const check = async (key, value) =>
    p.waitForFunction(
      (k, v) =>
        getComputedStyle(document.querySelector(".am-gallery"))
          .getPropertyValue("--" + k)
          .trim() === v,
      { timeout: 3000 },
      key,
      value
    )
  await p.select('[aria-label="Load theme"]', "02 / Blueprint")
  await check("primary", "#173eaf")
  await click("Undo")
  await check("primary", "#13161a")
  await click("Redo")
  await check("primary", "#173eaf")
  await click("Reset Primary")
  await check("primary", "#13161a")
  await click("Toggle theme")
  await check("primary", "#a6c3ff")
  await tab("Dimensions")
  await p.focus("#setting-height")
  await p.keyboard.press("ArrowRight")
  await check("control-medium", "35px")
  await click("Duplicate theme")
  await p.reload({ waitUntil: "networkidle2" })
  await check("control-medium", "35px")
  await p.waitForSelector('[aria-label="Load theme"] option[value="0"]')
  await tab("Motion")
  await p.click("#setting-reduced")
  await check("motion", "0ms")
  await tab("Export")
  const preset = await p.$eval("textarea", (n) => n.value)
  assert.equal(JSON.parse(preset).height, 35)
  for (const f of ["CSS variables", "Tailwind v4", "Design tokens", "shadcn"]) {
    await p.select('[aria-label="Export format"]', f)
    const content = await p.$eval("textarea", (n) => n.value)
    assert.ok(content.includes("35px"), f)
    if (f === "shadcn" || f === "Design tokens") JSON.parse(content)
  }
  await p.select('[aria-label="Load theme"]', "01 / Carbon")
  await check("control-medium", "34px")
  await p.$eval(
    ".am-import input",
    (input, value) => {
      const dt = new DataTransfer()
      dt.items.add(new File([value], "studio.json"))
      input.files = dt.files
      input.dispatchEvent(new Event("change", { bubbles: true }))
    },
    preset
  )
  await check("control-medium", "35px")
  await p.select('[aria-label="Preview scene"]', "Register")
  await p.waitForSelector(".am-records")
  await click("Mobile preview")
  assert.ok(await p.$eval(".am-preview", (n) => n.clientWidth <= 390))
  await click("Desktop preview")
  await p.select('[aria-label="Load theme"]', "01 / Carbon")
  for (const width of [320, 375, 768, 1024, 1440]) {
    await p.setViewport({ width, height: 850 })
    for (const scene of [
      "Application",
      "Dashboard",
      "Register",
      "Controls",
      "Print desk",
      "Dialog",
    ]) {
      await p.select('[aria-label="Preview scene"]', scene)
      await new Promise((r) => setTimeout(r, 110))
      const overflow = await p.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll(
            ".am-preview,.am-studio>aside,.am-workbench"
          ),
        ]
          .filter((e) => e.scrollWidth > e.clientWidth + 2)
          .map((e) => [e.className, e.scrollWidth - e.clientWidth])
      )
      if (overflow.length) errors.push([scene, width, overflow])
    }
  }
  assert.deepEqual(errors, [])
  console.log(
    "Studio history, persistence, imports, exports and layouts passed"
  )
} finally {
  await browser.close()
}
