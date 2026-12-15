import assert from "node:assert/strict"

export async function checkDocuments(page) {
  const proof = (name, variant) =>
    `section[data-component="${name}"][data-variant="${variant}"]`
  const contains = (selector, text) =>
    page.waitForFunction(
      (target, expected) =>
        document.querySelector(target)?.textContent.includes(expected),
      {},
      selector,
      text
    )

  const files = proof("attachment", "File set")
  await page.click(files + " .am-attachment button")
  await contains(files, "Restore files")
  await page.click(files + " .text")
  await contains(files, "alpine-proof.pdf")

  const bubble = proof("bubble", "Exchange")
  await page.click(bubble + " button")
  await contains(bubble, "Approved")

  const code = proof("code-block", "CSS")
  await page.click(code + " button")
  await page.waitForFunction(
    (selector) =>
      /Copied|Select the code/.test(
        document.querySelector(selector)?.textContent
      ),
    {},
    code + " .am-code-feedback"
  )

  const reading = proof("direction", "Left to right")
  await page.click(reading + " button")
  await page.waitForSelector(reading + ' [dir="rtl"]')

  const item = proof("item", "Regular")
  await page.click(item + " .am-item button")
  await page.waitForSelector(item + ' [aria-pressed="true"]')

  const keys = proof("kbd", "Paper")
  await page.focus(keys + " button:last-child")
  await page.keyboard.press("ArrowRight")
  await contains(keys, "Plate 02")

  const note = proof("marker", "Divider")
  await page.click(note + " button")
  assert.equal(
    await page.$$eval(note + " .am-annotation", (nodes) => nodes.length),
    1
  )

  const message = proof("message", "Text")
  await page.click(message + " button")
  await page.waitForSelector(message + ' .am-message[data-self="true"]')

  const log = proof("message-scroller", "Log")
  await page.click(log + " .am-message-scroll button:last-child")
  await page.waitForFunction(
    (selector) => document.querySelector(selector).scrollTop > 0,
    {},
    log + " .am-feed"
  )

  const menu = proof("navigation-menu", "Directory")
  await page.click(menu + " .am-navigation button")
  const destination = menu + " .am-option:nth-child(2)"
  await page.waitForSelector(destination, { visible: true })
  await page.click(destination)
  await contains(menu + " .am-browse > small", "Editions")

  const survey = proof("questionnaire", "Print order")
  await page.click(survey + " .am-radio")
  await page.click(survey + " .solid")
  await contains(survey, "Choose a finish")

  const rule = proof("separator", "Horizontal")
  await page.click(rule + " button")
  await page.waitForSelector(rule + ' .am-divider[data-variant="rule"]')

  const trace = proof("trace", "Sequence")
  await page.focus(trace + " .am-trace summary")
  await page.keyboard.press("Enter")
  await page.waitForSelector(trace + " .am-trace details[open]")
}
