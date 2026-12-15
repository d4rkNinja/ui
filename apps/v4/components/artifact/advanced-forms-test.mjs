// Run with node advanced-forms-test.mjs, optionally setting PUPPETEER_EXECUTABLE_PATH.
import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const entry = root.replaceAll("\\", "/") + "advanced-forms-harness.jsx"
const bundle = await build({
  root,
  publicDir: false,
  configFile: false,
  logLevel: "error",
  esbuild: { jsx: "automatic" },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [
    {
      name: "forms-harness",
      resolveId: (id) =>
        id.endsWith("advanced-forms-harness.jsx") ? entry : null,
      load: (id) =>
        id === entry
          ? `
    import {createRoot} from 'react-dom/client'
    import {advancedFormsSpecs} from './advanced-forms-spec'
    import './artifact.css'
    import './advanced-forms.css'
    createRoot(document.getElementById('mount')).render(
      Object.entries(advancedFormsSpecs).flatMap(([name,spec])=>Object.entries(spec.variants).map(([variant,content])=>
        <section key={name+variant} data-sample={name} data-variant={variant}>{content}</section>)))
  `
          : null,
    },
  ],
  build: { write: false, lib: { entry, formats: ["iife"], name: "FormsTest" } },
})
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.setDefaultTimeout(3000)
  await page.setContent(
    '<!doctype html><style>*{box-sizing:border-box;margin:0;padding:0;border:0}button,input{font:inherit;color:inherit}section{padding:12px}</style><main id="mount" class="am"></main>'
  )
  for (const file of bundle[0].output) {
    if (file.type === "chunk") await page.addScriptTag({ content: file.code })
    else if (file.fileName.endsWith(".css"))
      await page.addStyleTag({ content: file.source })
  }
  await page.waitForSelector("[data-sample]")
  for (const width of [280, 640, 1024]) {
    await page.setViewport({ width, height: 840 })
    const overflow = await page.$$eval("section", (nodes) =>
      nodes
        .filter((n) => n.scrollWidth > n.clientWidth + 1)
        .map((n) => n.dataset.sample + " " + n.dataset.variant)
    )
    assert.deepEqual(overflow, [], "Overflow at " + width + ": " + overflow)
  }
  const sample = (name) => '[data-sample="' + name + '"] '
  const click = (name, target) => page.click(sample(name) + target)
  const value = (name, target = "input") =>
    page.$eval(sample(name) + target, (e) => e.value)
  const key = (k) => page.keyboard.press(k)
  const wait = (name, target) => page.waitForSelector(sample(name) + target)
  const type = (name, text) => page.type(sample(name) + "input", text)
  await click("Multi Select", '[aria-label="Remove Satin"]')
  await type("Multi Select", "Vel")
  await page.waitForSelector('[role="option"]')
  await key("ArrowDown")
  await key("Enter")
  await wait("Multi Select", '[aria-label="Remove Vellum"]')
  await key("Escape")
  await type("Tag Input", "delta,delta,")
  assert.equal((await page.$$('[aria-label="Remove delta"]')).length, 1)
  await click("Number Input", '[aria-label="Increase Edition size"]')
  assert.equal(await value("Number Input"), "30")
  await click("Currency Input", '[aria-label="Increase Unit price"]')
  assert.equal(await value("Currency Input"), "34.51")
  await type("Password Input", "example")
  await click("Password Input", '[aria-label="Show password"]')
  await wait("Password Input", 'input[type="text"]')
  await click("Color Picker", '[aria-label="#a8b7de"]')
  assert.equal(
    await value("Color Picker", "input:not([type=color])"),
    "#a8b7de"
  )
  assert.equal(
    await page.$eval(
      sample("Date Time Range Picker") + ".am-entry:nth-child(2) input",
      (n) => n.min
    ),
    "2026-11-13T10:00"
  )
  const drop = (type) =>
    page.$eval(
      ".am-af-drop",
      (el, t) => {
        const transfer = new DataTransfer()
        transfer.items.add(new File(["proof"], "proof." + t))
        el.dispatchEvent(
          new DragEvent("drop", { bubbles: true, dataTransfer: transfer })
        )
      },
      type
    )
  await drop("txt")
  await wait("File Upload", '[role="alert"]')
  await drop("pdf")
  await click("File Upload", '[aria-label="Remove proof.pdf"]')
  assert.equal(
    await page.$eval(sample("File Upload") + "input", (n) => n.files.length),
    0
  )
  await click("Stepper", ".solid")
  await wait("Stepper", "li:nth-child(3)[aria-current]")
  await click("Multi Step Form", ".solid")
  await wait("Multi Step Form", "input:invalid:focus")
  await type("Multi Step Form", "Field notes")
  await click("Multi Step Form", ".solid")
  await wait("Multi Step Form", '[role="group"][aria-label="Contact"]:focus')
  await page.type(
    sample("Multi Step Form") + 'input[type="email"]',
    "proof@example.org"
  )
  await click("Multi Step Form", ".solid")
  await wait("Multi Step Form", "output")
  assert.match(await value("Multi Step Form", "output"), /Field notes × 5/)
  await type("Country Selector", "Japan")
  await page.waitForSelector('[role="option"]')
  await key("ArrowDown")
  await key("Enter")
  await wait("Country Selector", 'input[value*="JP"]')
  await click("Dynamic Form Builder", ".quiet")
  await wait("Dynamic Form Builder", '[aria-label="Move Field 2 up"]')
  await click("Dynamic Form Builder", '[aria-label="Move Field 2 up"]')
  assert.equal(await value("Dynamic Form Builder"), "Field 2")
  await click("Dynamic Form Builder", ".solid")
  await page.type(
    sample("Dynamic Form Builder") + 'input[name="title"]',
    "Press"
  )
  await click("Dynamic Form Builder", '[type="submit"]')
  assert.match(await value("Dynamic Form Builder", "output"), /Press/)
  await click("Inline Editable", ".am-af-edit")
  await key("End")
  await page.keyboard.type(" II")
  await key("Enter")
  await wait("Inline Editable", '[aria-label*="Tidewatch II"]')
  await click("Rating", "label:nth-child(4)")
  assert.equal(await value("Rating", "output"), "4 / 5")
  assert.deepEqual(errors, [])
  console.log(
    "Advanced forms passed",
    await page.$$eval("section", (nodes) => nodes.length),
    "variants"
  )
} finally {
  await browser.close()
}
