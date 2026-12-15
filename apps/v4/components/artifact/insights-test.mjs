import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const entry = root + "insights-preview.jsx"
const { output } = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "error",
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "insights-preview",
      resolveId(id) {
        if (id === entry) return id
      },
      load(id) {
        if (id === entry)
          return `
 import { createRoot } from "react-dom/client"
 import { insightsSpecs } from "./insights-spec"
 import "./artifact.css"
 createRoot(document.querySelector("main")).render(Object.entries(insightsSpecs).map(([name,spec])=><section id={name.replaceAll(" ","")} key={name}>{Object.values(spec.variants)[0]}</section>))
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
  const p = await browser.newPage()
  const errors = []
  p.on("pageerror", (error) => errors.push(error.message))
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text())
  })
  await p.setViewport({ width: 1280, height: 980 })
  await p.setContent(
    '<!doctype html><style>*{margin:0;padding:0;box-sizing:border-box}button,input,select{border:none;font:inherit;color:inherit;background:none}main{background:var(--paper)}main>section{padding:8px}</style><main class="am"></main>'
  )
  await p.addStyleTag({
    content: output.find((o) => o.fileName.endsWith(".css")).source,
  })
  await p.addScriptTag({ content: output.find((o) => o.type === "chunk").code })
  await p.waitForSelector(".am-in-app")
  const app = "#EditionAnalytics "
  const click = (selector) => p.locator(app + selector).click()
  const wait = (selector) => p.waitForSelector(app + selector)
  const text = (selector) => p.$eval(app + selector, (n) => n.innerText)
  const width = (w) =>
    p.$eval("main", (node, v) => (node.style.width = v + "px"), w)
  assert.equal(await p.$$eval("main>section", (n) => n.length), 7)
  for (const dark of ["false", "true"]) {
    await p.$eval("main", (n, v) => (n.dataset.dark = v), dark)
    for (const w of [220, 260, 320, 420, 720, 860, 1240]) {
      await width(w)
      const overflow = await p.$$eval("main>section", (elements) =>
        elements.flatMap((node) =>
          [node, ...node.querySelectorAll("*")]
            .filter(
              (n) =>
                !n.classList.contains("am-in-plot") &&
                n.clientWidth &&
                n.scrollWidth > n.clientWidth + 2 &&
                getComputedStyle(n).overflowX === "visible"
            )
            .map(
              (n) =>
                node.id +
                " " +
                n.className +
                " " +
                (n.scrollWidth - n.clientWidth)
            )
        )
      )
      assert.deepEqual(overflow, [], "Overflow " + w + " " + overflow.join(","))
      if (process.env.INSIGHTS_PREVIEW && (w === 1240 || w === 320)) {
        await new Promise((r) => setTimeout(r, 500))
        await (
          await p.$("#EditionAnalytics")
        ).screenshot({
          path: process.env.INSIGHTS_PREVIEW + "-" + w + "-" + dark + ".png",
        })
      }
    }
  }
  await p.focus("#BrushChart [data-endpoint=start]")
  await p.keyboard.press("ArrowRight")
  assert.equal(
    await p.$eval("#BrushChart [data-endpoint=start]", (n) => n.ariaValueNow),
    "8"
  )
  await p.$eval("#DonutChart svg", (n) => n.scrollIntoView({ block: "center" }))
  const ring = await (await p.$("#DonutChart svg")).boundingBox()
  await p.mouse.click(ring.x + ring.width * 0.83, ring.y + ring.height * 0.51)
  await p.waitForSelector("#DonutChart circle[data-active=true]")
  await p.locator("#WaffleChart button:last-child").click()
  assert.ok((await p.$$("#WaffleChart [data-muted=true]")).length > 0)
  await p
    .locator("#SlopeChart .am-in-ranks:first-child button:last-child")
    .click()
  assert.equal((await p.$$("#SlopeChart button[aria-pressed=true]")).length, 2)
  await click(".am-in-panel .am-in-presets button:first-child")
  await wait('[data-endpoint=start][aria-valuenow="21"]')
  await click('[aria-label="Report metric"] button:last-child')
  await click(".am-in-keys button:first-child")
  await wait(
    '[aria-label="Channel filter"] button:nth-child(2)[aria-pressed=true]'
  )
  await click('[aria-label="Chart layout"] button:last-child')
  await wait(".am-in-waffle")
  assert.equal((await p.$$(app + ".am-in-waffle i")).length, 100)
  assert.equal(await text(".am-in-brush output"), "433")
  await width(280)
  assert.equal(await text(".am-in-brush output"), "433")
  await click(".am-in-summary button")
  assert.equal((await p.$$(app + " details")).length, 7)
  await click("summary")
  await wait("details[open]")
  await click(".am-in-body .am-in-panel button")
  assert.match(await text("summary"), /22 Nov/)
  await p.evaluate(() => {
    window.openCSV = null
    const create = URL.createObjectURL
    URL.createObjectURL = (blob) => {
      window.openCSV = blob
      return create(blob)
    }
    HTMLAnchorElement.prototype.click = () => {}
  })
  await click(".am-in-head .am-btn")
  const lines = (await p.evaluate(() => window.openCSV.text())).split("\r\n")
  assert.equal(lines.length, 8)
  assert.equal(lines[1], '"22 Nov","Online",112,46')
  await width(860)
  await click('[aria-label="Report view"] button:first-child')
  await wait(".am-in-plot")
  await p.$eval(app + ".am-in-plot", (n) =>
    n.scrollIntoView({ block: "center" })
  )
  const {
    x,
    y,
    width: w,
  } = await (await p.$(app + ".am-in-plot")).boundingBox()
  await p.mouse.move(x + w * 0.2, y + 20)
  await p.mouse.down()
  await p.mouse.move(x + w * 0.51, y + 20, { steps: 6 })
  await p.mouse.up()
  await wait('[data-endpoint=start][aria-valuenow="5"]')
  await wait('[data-endpoint=end][aria-valuenow="14"]')
  await p.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ])
  await click(".am-in-panel .am-in-presets button:last-child")
  assert.equal(
    await p.$eval(app + ".am-in-column i", (n) => n.getAnimations().length),
    0
  )
  assert.deepEqual(errors, [])
  console.log(
    "Seven analytics previews passed, including keyboard and pointer selection, channel drilldown, CSV, both themes and seven widths."
  )
} finally {
  await browser.close()
}
