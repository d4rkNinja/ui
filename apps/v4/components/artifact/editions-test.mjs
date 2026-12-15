import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const entry = root + "editions-test-entry.jsx"
const { output } = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "error",
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "editions-fixture",
      resolveId(id) {
        if (id === entry) return entry
      },
      load(id) {
        if (id === entry)
          return `
 import {createRoot} from "react-dom/client"
 import {editionsSpecs} from "./editions-spec"
 import "./artifact.css"
 import "./editions.css"

 createRoot(document.querySelector("main")).render(
 Object.entries(editionsSpecs).flatMap(([name,spec])=>Object.values(spec.variants).map((demo,i)=><section key={name+i} id={name.replaceAll(" ","")+i}>{demo}</section>)))
 `
      },
    },
  ],
  build: {
    write: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: entry,
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
})
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  page.setDefaultTimeout(3000)
  const errors = []
  page.on("pageerror", (e) => errors.push(e.message))
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text())
  })
  await page.setViewport({ width: 1320, height: 800 })
  await page.setContent(
    '<!doctype html><style>*{margin:0;padding:0;box-sizing:border-box}button,input,select{border:none;font:inherit;color:inherit;background:none}main{background:var(--paper)}main>section{padding:8px}</style><main class="am"></main>'
  )
  await page.addStyleTag({
    content: output.find((o) => o.fileName.endsWith(".css")).source,
  })
  await page.addScriptTag({
    content: output.find((o) => o.type === "chunk").code,
  })

  const shop = "#EditionShop0 "
  const click = (selector) => page.locator(shop + selector).click()
  const text = (selector) => page.$eval(shop + selector, (n) => n.textContent)
  const checkLayout = async () => {
    for (const width of [220, 320, 680, 1240]) {
      await page.evaluate((w) => {
        for (const item of document.querySelectorAll("main>section"))
          item.style.width = w + "px"
      }, width)
      const overflow = await page.$$eval("main>section", (items) =>
        items.filter((n) => n.scrollWidth > n.clientWidth + 1).map((n) => n.id)
      )
      assert.deepEqual(overflow, [], "Overflow at " + width + " " + overflow)
    }
  }
  await page.waitForSelector(shop + ".am-ed-grid")
  assert.equal(await page.$$eval("main>section", (s) => s.length), 7)
  await checkLayout()
  await page.click("#PaperSwatches0 label:nth-of-type(3)")
  assert.match(
    await page.$eval("#PaperSwatches0 output", (n) => n.innerText),
    /Sage/
  )
  await page.click("#QuantityStepper0 button:last-child")
  assert.equal(
    await page.$eval("#QuantityStepper0 output .am-sr", (n) => n.innerText),
    "3"
  )
  await page.click("#DeliveryTracker0 .am-btn")
  await page.waitForSelector(
    "#DeliveryTracker0 li:nth-child(3) [aria-current=step]"
  )
  await page.click("#EditionConfigurator0 .solid")
  await page.waitForSelector("#EditionConfigurator0 .quiet")
  await page.click("#OrderSummary0 .am-ed-bill .solid")
  await page.waitForSelector("#OrderSummary0 output:only-of-type")
  for (const dark of [false, true]) {
    await page.$eval("main", (node, d) => (node.dataset.dark = d), dark)
    await page.emulateMediaFeatures([
      {
        name: "prefers-reduced-motion",
        value: dark ? "reduce" : "no-preference",
      },
    ])
    await checkLayout()
    if (process.env.EDITION_PREVIEW && !dark)
      await (
        await page.$(shop + ".am-ed-shop")
      ).screenshot({ path: process.env.EDITION_PREVIEW })
    await page.type(shop + 'input[type="search"]', "missing")
    await click(".am-ix-empty button")
    await page.select(shop + "select", "Price")
    assert.match(await text(".am-ed-grid button"), /Refraction/)
    await click(".am-ed-grid button")
    await checkLayout()
    await click(".am-ed-loupe button")
    await page.keyboard.press("ArrowRight")
    assert.equal(
      await page.$eval(
        shop + ".am-ed-loupe button>span",
        (s) => s.style.transformOrigin
      ),
      "60% 50%"
    )
    await page.keyboard.press("Escape")
    await page.waitForSelector(shop + ".am-ed-loupe button[aria-pressed=false]")
    await click(".am-ed-paper label:nth-of-type(2)")
    await page.select(shop + "select", "A3")
    await click(".am-ed-step button:last-child")
    assert.match(await text(".solid"), /102/)
    await click(".solid")
    await checkLayout()
    assert.equal(await text(".am-ed-bill output"), "$108")
    await click("header button:first-child")
    await click(".am-ed-grid button")
    await click(".am-ed-paper label:nth-of-type(2)")
    await page.select(shop + "select", "A3")
    await click(".solid")
    assert.equal(await text(".am-ed-item output .am-sr"), "3")
    await click(".am-ed-item .am-ed-step button:first-child")
    await page.select(shop + "select", "Pickup")
    assert.equal(await text(".am-ed-bill output"), "$102")
    await click(".am-ed-bill .solid")
    await checkLayout()
    assert.match(await text(".am-ix-empty"), /Pickup/)
    await click(".am-ed-track li:nth-child(2) button")
    assert.match(await text(".am-ed-track p"), /printed/)
    await click(".am-ed-receipt .solid")
    await click(".am-ed-grid button")
    await click(".solid")
    await click("button[aria-label^=Remove]")
    await page.waitForSelector(shop + " .am-ix-empty")
    await click("header button:first-child")
  }
  assert.deepEqual(errors, [])
  console.log(
    "All edition controls, blocks, checkout, responsive sizes and appearances passed"
  )
} finally {
  await browser.close()
}

