// Run from this folder with node workspace-test.mjs. No running app needed.
import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const entry = root + "workspace-test-entry.tsx"
const result = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "error",
  plugins: [
    {
      name: "workspace-fixture",
      resolveId(id) {
        if (id === entry) return id
      },
      load(id) {
        if (id === entry)
          return `
import {createRoot} from 'react-dom/client'
import {workspaceSpecs} from './workspace-spec'
import './artifact.css'

createRoot(document.body).render(<div className="am">{Object.entries(workspaceSpecs).map(([name,spec])=>Object.entries(spec.variants).map(([variant,node])=><div key={name+variant} data-demo={name} data-variant={variant}>{node}</div>))}</div>)
`
      },
    },
  ],
  build: {
    write: false,
    rollupOptions: { input: entry, output: { format: "iife" } },
  },
})
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.setContent(
    "<!doctype html><style>*{box-sizing:border-box;border:0 solid;margin:0;padding:0}button,input,select{background:transparent;color:inherit;font:inherit}[data-demo]{padding:12px}</style><body></body>"
  )
  for (const file of result.output)
    if (file.fileName.endsWith(".css"))
      await page.addStyleTag({ content: file.source })
  await page.addScriptTag({
    content: result.output.find((o) => o.isEntry).code,
  })
  page.setDefaultTimeout(3000)
  const app = ".am-ws-shell "
  const click = (selector) => page.click(selector)
  const read = (selector) => page.$eval(selector, (n) => n.innerText)
  const exists = (selector) => page.waitForSelector(selector, { visible: true })
  await exists(app)
  assert.equal(
    await page.$$eval(
      "[data-demo]",
      (nodes) => new Set(nodes.map((n) => n.dataset.demo)).size
    ),
    14
  )
  for (const dark of [false, true]) {
    await page.$eval(
      ".am",
      (root, dark) => (root.dataset.dark = String(dark)),
      dark
    )
    for (const width of [1060, 640, 320, 266]) {
      await page.setViewport({ width, height: 780 })
      await exists(app + (width > 560 ? ".am-ws-rail" : ".am-ws-mobile"))
      const overflows = await page.$$eval("[data-demo]", (nodes) =>
        nodes
          .filter((n) => n.scrollWidth > n.clientWidth + 1)
          .map((n) => n.dataset.demo + ": " + n.scrollWidth)
      )
      assert.deepEqual(overflows, [], width + " " + overflows)
    }
  }
  await click(app + '.am-ws-mobile [title="Inbox"]')
  await click(app + '[aria-label="Mark all as read"]')
  await page.setViewport({ width: 1060, height: 800 })
  await exists(app + '.am-ws-rail [title="Inbox"][aria-current=page]')
  assert.match(await read(app + "footer"), /0 unread/i)
  await click(app + '.am-ws-rail [title="Overview"]')
  await page.select(app + '[data-task="001"] select', "proof")
  assert.equal(await read(app + ".am-ws-card strong"), "00")
  await exists(app + '[aria-label="Proof"] [data-task="001"]')
  const source = await page.$(app + '[data-task="001"] strong')
  const destination = await page.$(app + 'section[aria-label="Print"] header')
  const a = await source.boundingBox()
  const b = await destination.boundingBox()
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 16 })
  await page.mouse.up()
  await exists(app + '[aria-label="Print"] [data-task="001"]')
  await click(app + '.am-ws-rail [title="Files"]')
  await click(app + ".am-ws-files .am-file-line > button:first-child")
  await page.type(app + ".am-ws-files input", "contact")
  await click(app + ".am-ws-files .am-file-line > button:first-child")
  assert.match(await read(app + "footer"), /contact sheet/i)
  await click(app + '[aria-label="Up one folder"]')
  assert.equal(await page.$eval(app + ".am-ws-files input", (n) => n.value), "")
  await click(app + "header button")
  await exists(".am-palette input")
  await page.type(".am-palette input", "queue")
  await page.keyboard.press("Enter")
  await exists(app + '.am-ws-rail [title="Queue"][aria-current=page]')
  await page.waitForSelector(".am-palette", { hidden: true })
  await click(app + "header button")
  await exists(".am-palette input")
  assert.match(await read(".am-palette"), /recent/i)
  await page.keyboard.press("Escape")
  await page.waitForSelector(".am-palette", { hidden: true })
  await exists(".am-ws-shell > header button:focus")
  const demoRail = '[data-demo="Responsive Sidebar"]'
  await page.$eval(demoRail, (root) => (root.style.width = "115px"))
  await page.waitForSelector(demoRail + " .am-ws-rail [aria-pressed]", {
    hidden: true,
  })
  await page.$eval(demoRail, (root) => (root.style.width = ""))
  await click('[data-demo="Responsive Sidebar"] button')
  await exists('[data-demo="Responsive Sidebar"] [data-collapsed=true]')
  await click('.am-ws-dock [title="Inbox"]')
  await exists('.am-ws-dock [title="Inbox"][aria-current=page]')
  await click('[data-demo="Floating Action Toolbar"] [aria-label="Add copy"]')
  assert.match(
    await read('[data-demo="Floating Action Toolbar"] output'),
    /2 copies/
  )
  await click('[data-demo="Master Detail"] nav button:nth-child(2)')
  assert.match(
    await read('[data-demo="Master Detail"] .am-ws-detail > div'),
    /Sea wall/
  )
  await click('[data-demo="Status Bar"] button')
  assert.match(await read('[data-demo="Status Bar"]'), /paused/i)
  await page.type(".am-ws-settings input", "X")
  await click(".am-ws-settings nav button:nth-child(2)")
  await click(".am-ws-settings nav button")
  assert.match(await page.$eval(".am-ws-settings input", (n) => n.value), /X/)
  const separator = '.am-ws-split [role="separator"]'
  await page.focus(separator)
  const previous = await page.$eval(separator, (n) =>
    n.getAttribute("aria-valuenow")
  )
  await page.keyboard.press("ArrowRight")
  await page.waitForFunction(
    (selector, value) =>
      document.querySelector(selector).getAttribute("aria-valuenow") !== value,
    {},
    separator,
    previous
  )
  await page.setViewport({ width: 320, height: 800 })
  await exists(".am-ws-split[data-vertical=true]")
  assert.deepEqual(errors, [])
  console.log("Workspace interactions and responsive layouts passed")
} finally {
  await browser.close()
}
