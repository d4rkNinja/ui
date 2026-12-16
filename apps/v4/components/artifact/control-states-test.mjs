import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"

// Run after build.mjs, without the gallery's global styles or Tailwind reset.
const css = fileURLToPath(
  new URL("../../build/artifact/artifact.css", import.meta.url)
)
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  const clear = "rgba(0, 0, 0, 0)"
  const color = (selector) =>
    page.$eval(selector, (el) => getComputedStyle(el).backgroundColor)
  const settle = () =>
    page.evaluate(async () => {
      await new Promise(requestAnimationFrame)
      await Promise.all(document.getAnimations().map((a) => a.finished))
    })
  for (const dark of [false, true]) {
    await page.setContent(`
      <div class="am" data-dark="${dark}">
        <button class="am-btn quiet icon">Menu</button>
        <button class="am-btn quiet">Sort</button>
        <button class="am-btn text" disabled>Disabled</button>
        <button class="am-btn solid">Add</button>
        <nav class="am-sidebar">
          <button aria-current="true">Work</button>
          <button aria-current="false">Home</button>
        </nav>
      </div>`)
    await page.addStyleTag({ path: css })
    await settle()
    assert.notEqual(await color(".solid"), clear)
    const selected = await color("[aria-current=true]")
    assert.notEqual(selected, clear)
    for (const target of [
      ".icon",
      ".quiet:not(.icon)",
      "[aria-current=false]",
    ]) {
      assert.equal(await color(target), clear)
      await page.hover(target)
      await settle()
      assert.notEqual(await color(target), clear)
      assert.equal(await color("[aria-current=true]"), selected)
      await page.mouse.move(0, 0)
      await settle()
      assert.equal(await color(target), clear)
    }
    await page.hover(":disabled")
    await settle()
    assert.equal(await color(":disabled"), clear)
  }
  for (const reduced of [false, true]) {
    await page.emulateMediaFeatures([
      {
        name: "prefers-reduced-motion",
        value: reduced ? "reduce" : "no-preference",
      },
    ])
    await page.hover(".icon")
    await page.mouse.down()
    await settle()
    assert.equal(
      await page.$eval(".icon", (el) => getComputedStyle(el).scale),
      reduced ? "none" : "0.98"
    )
    await page.mouse.up()
    await page.mouse.move(0, 0)
    await settle()
  }
  await page.setViewport({ width: 390, height: 844, hasTouch: true })
  await page.setContent(
    '<div class="am"><button class="am-btn quiet icon">Menu</button></div>'
  )
  await page.addStyleTag({ path: css })
  await settle()
  await page.tap(".icon")
  // Chrome briefly keeps :active after touchend. Wait for release.
  await page.waitForSelector(".icon:not(:active)")
  await settle()
  assert.equal(await color(".icon"), clear)
  console.log(
    "Standalone control states passed in light, dark, reduced motion and touch."
  )
} finally {
  await browser.close()
}
