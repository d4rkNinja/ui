import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const entry = root + "data-test-entry.jsx"
const { output } = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "error",
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "data-fixture",
      resolveId(id) {
        if (id === entry) return entry
      },
      load(id) {
        if (id === entry)
          return `
 import {createRoot} from "react-dom/client"
 import {advancedDataSpecs} from "./advanced-data-spec"
 import "./artifact.css"

 createRoot(document.querySelector("main")).render(
 Object.entries(advancedDataSpecs).flatMap(([name,spec])=>Object.values(spec.variants).map((demo,i)=><section key={name+i} id={name.replaceAll(" ","")+i}>{demo}</section>)))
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
  await page.setViewport({ width: 1280, height: 800 })
  await page.setContent(
    '<!doctype html><style>*{margin:0;padding:0;box-sizing:border-box}button,input,select{border:none;font:inherit;color:inherit;background:none}main{background:var(--paper)}section{padding:8px}</style><main class="am"></main>'
  )
  await page.addStyleTag({
    content: output.find((o) => o.fileName.endsWith(".css")).source,
  })
  await page.addScriptTag({
    content: output.find((o) => o.type === "chunk").code,
  })
  const table = "#DataTable0 "
  const layout = (mode) =>
    page.waitForSelector(table + '[data-layout="' + mode + '"]')
  const click = (selector) => page.click(table + selector)
  const wrap = async (width) =>
    page.$eval("#DataTable0", (el, w) => (el.style.width = w + "px"), width)
  const content = (selector) => page.$eval(selector, (el) => el.innerText)
  await layout("table")
  if (process.env.DATA_PREVIEW)
    await page.screenshot({ path: process.env.DATA_PREVIEW })
  assert.equal(await page.$$eval("main>section", (els) => els.length), 19)
  await click("th:nth-child(5) button")
  assert.match(await content(table + "tbody tr"), /North wall/)
  await click('[aria-label="Next page"]')
  await click('[aria-label="Select Tidewatch"]')
  await click('[aria-label="Details for Tidewatch"]')
  await click("tbody tr .am-btn.quiet")
  await wrap(620)
  await layout("compact")
  assert.match(await content(table + "tbody"), /linen stock/)
  // Header labels render uppercase (mono micro-labels), so innerText is
  // uppercase here; match case-insensitively.
  assert.match(await content(table + "thead"), /Edition/i)
  assert.match(await content(table + "tbody"), /Ready|Proof|Draft/i)
  assert.doesNotMatch(await content(table + "thead"), /Studio/i)
  assert.match(await content(table), /Oslo|Tallinn|Malmö|Bergen|Turku|Aarhus|Helsinki/)
  assert.equal(
    await page.$eval(table + '[aria-label="Select Tidewatch"]', (el) =>
      el.getAttribute("aria-checked")
    ),
    "true"
  )
  await wrap(320)
  await layout("cards")
  assert.match(await content(table + "article"), /Tidewatch/)
  assert.match(await content(table + "article"), /linen stock/)
  assert.match(await content(table + "article"), /Pinned/)
  assert.equal(
    await page.$eval(table + '[aria-label="Select Tidewatch"]', (el) =>
      el.getAttribute("aria-checked")
    ),
    "true"
  )
  await click('[aria-label="Reverse sort"]')
  assert.match(await content(table + "article"), /Solar index/)
  await page.type(table + 'input[type="search"]', "North")
  await wrap(1150)
  await layout("table")
  assert.equal(await page.$$eval(table + "tbody tr", (els) => els.length), 1)
  await page.focus(table + '[aria-label="Resize Edition"]')
  const editionWidth = () =>
    page.$eval(table + "thead th:nth-child(2)", (el) => el.clientWidth)
  const originalWidth = await editionWidth()
  await page.keyboard.press("ArrowRight")
  assert.ok((await editionWidth()) > originalWidth)
  assert.equal(
    await page.$eval(table + '[aria-label="Resize Edition"]', (el) =>
      el.getAttribute("aria-valuenow")
    ),
    "14"
  )
  await click('[aria-label="Columns"]')
  await click(".am-column-settings label:last-of-type button")
  assert.equal(await page.$$eval(table + "thead th", (els) => els.length), 6)
  await page.click('#TreeTable0 [aria-label="Details for Linen series"]')
  assert.match(await content("#TreeTable0"), /Tidewatch/)
  await page.type("#TreeTable0 input", "Solar")
  assert.match(await content("#TreeTable0"), /Solar index/)
  assert.doesNotMatch(await content("#TreeTable0"), /Tidewatch/)
  await page.focus("#TreeView0 [role=treeitem]")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  assert.equal(
    await page.evaluate(() =>
      document.activeElement.innerText.includes("Tidewatch")
    ),
    true
  )
  await page.$eval(
    "#VirtualizedList0 [role=list]",
    (el) => (el.scrollTop = el.scrollHeight)
  )
  await page.waitForSelector('[aria-posinset="5000"]')
  assert.ok((await page.$$eval("[role=listitem]", (els) => els.length)) < 15)
  await page.click("#ComparisonTable0 [role=checkbox]")
  assert.doesNotMatch(await content("#ComparisonTable0"), /Linen/)
  await page.focus("#Heatmap0 button")
  await page.keyboard.press("ArrowDown")
  assert.match(await content("#Heatmap0 output"), /Nov 8/)
  await page.click("#ActivityFeed0 button")
  assert.match(await content("#ActivityFeed0"), /Files received/)
  await page.click("#PropertyInspector0 [role=checkbox]")
  assert.match(await content("#PropertyInspector0"), /unsigned/)
  await page.type("#SearchToolbar0 input", "tide")
  assert.match(await content("#SearchToolbar0"), /1 EDITIONS/i)
  await page.click("#FilterBuilder0 [aria-label='Remove rule 1']")
  assert.match(await content("#FilterBuilder0"), /8 EDITIONS/i)
  await page.$eval("#DataTable0", (el) => (el.style.width = ""))
  for (const dark of [false, true]) {
    await page.$eval(
      "main",
      (el, mode) => (el.dataset.dark = String(mode)),
      dark
    )
    for (const width of [320, 600, 1040]) {
      await page.setViewport({ width, height: 800 })
      await layout(
        width === 320 ? "cards" : width === 600 ? "compact" : "table"
      )
      const overflow = await page.$$eval("main>section", (els) =>
        els
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.id)
      )
      assert.deepEqual(overflow, [])
      assert.ok(
        await page.$eval(
          table + ".am-record-window",
          (el) => el.scrollWidth <= el.clientWidth + 1
        )
      )
      if (width === 320) {
        assert.ok(
          await page.$eval(
            "#DataTable2 .am-record-window",
            (el) => el.scrollWidth > el.clientWidth
          )
        )
      }
    }
  }
  assert.deepEqual(errors, [])
  console.log("Advanced data examples verified at 320, 600 and 1040px")
} finally {
  await browser.close()
}
