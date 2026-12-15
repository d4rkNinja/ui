import assert from "node:assert/strict"

// Start with a freshly mounted #proofs catalogue.
export async function checkForms(page) {
  const sample = (name, variant) =>
    `section[data-component="${name}"][data-variant="${variant}"] `
  const click = async (selector) => {
    await page.$eval(selector, (element) =>
      element.scrollIntoView({ block: "center", behavior: "instant" })
    )
    await page.click(selector)
  }
  const key = (name) => page.keyboard.press(name)
  const expectText = async (selector, text) => {
    try {
      await page.waitForFunction(
        (selector, text) =>
          document.querySelector(selector)?.textContent.includes(text),
        {},
        selector,
        text
      )
    } catch (cause) {
      throw new Error(`Expected "${text}" in ${selector}`, { cause })
    }
  }
  const visible = (selector) =>
    page.waitForSelector(selector, { visible: true })

  const button = sample("button", "Actions")
  await click(button + ".solid")
  await expectText(button + "output", "2 plates")
  const group = sample("button-group", "Horizontal")
  await click(group + ".quiet")
  await expectText(group + "output", "02")
  await click(group + ".text")
  await expectText(group + "output", "01")

  const checks = sample("checkbox", "Mixed")
  await click(checks + '[aria-checked="mixed"]')
  assert.equal(
    await page.$$eval(
      checks + '[aria-checked="true"]',
      (nodes) => nodes.length
    ),
    3
  )
  await visible(sample("field", "Disabled") + "fieldset:disabled")

  const combo = sample("combobox", "Search")
  await page.type(combo + "input", "Verm")
  await visible(combo + 'input[aria-expanded="true"]')
  await key("ArrowDown")
  await key("Enter")
  await expectText(combo + "output", "Vermilion")

  const form = sample("form", "Request")
  await click(form + 'button[type="submit"]')
  await visible(form + 'input[aria-invalid="true"]:focus')
  await page.keyboard.type("press@example.org")
  await key("Enter")
  await visible(form + 'output[data-success="true"]')

  const input = sample("input", "Contact")
  await click(input + '[aria-label="Show password"]')
  await visible(input + 'input[type="text"]')
  const identifier = sample("input-group", "Identifier")
  await page.type(identifier + "input", "x")
  await click(identifier + "button")
  assert.equal(
    await page.$eval(identifier + "input", (node) => node.value),
    "plate-01"
  )
  const otp = sample("input-otp", "Six digits")
  await page.type(otp + "input", "128a456")
  await expectText(otp + "output", "Code entered")
  assert.equal(await page.$eval(otp + "input", (node) => node.value), "128456")

  const label = sample("label", "Required")
  await click(label + "label")
  await visible(label + "input:required:focus")
  const native = sample("native-select", "Standard")
  await page.select(native + "select", "Gloss")
  await expectText(native + "output", "Gloss")

  const meter = sample("progress", "Run")
  await click(meter + '[aria-label="Advance ten percent"]')
  await visible(meter + '[aria-valuenow="70"]')
  const radio = sample("radio-group", "Resolution")
  await page.focus(radio + '[aria-checked="true"]')
  await page.keyboard.down("ArrowRight")
  try {
    await visible(radio + '[value="3×"][aria-checked="true"]')
  } finally {
    await page.keyboard.up("ArrowRight")
  }

  const select = sample("select", "Register")
  await page.focus(select + "button")
  await key("Enter")
  await visible('[role="option"]:focus')
  await key("ArrowDown")
  await expectText('[role="option"]:focus', "Vermilion")
  await key("Enter")
  await expectText(select + "output", "Vermilion")

  const slider = sample("slider", "Signal")
  await page.focus(slider + '[role="slider"]')
  await key("ArrowRight")
  await visible(slider + '[aria-valuenow="65"]')
  for (const state of [
    sample("skeleton", "Text"),
    sample("spinner", "Processing"),
  ]) {
    await visible(state + '[role="status"]')
    await click(state + "button")
    await expectText(state, "Proof ready")
  }
  const monitor = sample("switch", "Monitor")
  await click(monitor + '[role="switch"]')
  await visible(monitor + '[role="switch"]:disabled')
  const notes = sample("textarea", "Notes")
  await page.type(notes + "textarea", "Test")
  await expectText(notes + ".am-counter", "4/200")
  assert.equal(
    await page.$eval(
      notes + "textarea",
      (node) => getComputedStyle(node).backgroundImage
    ),
    "none"
  )
  const toggle = sample("toggle", "Grid")
  await click(toggle + "button")
  await visible(toggle + '[aria-pressed="false"]')
  const interval = sample("toggle-group", "Interval")
  await click(interval + "button")
  await expectText(interval + "output", "21 views")
}
