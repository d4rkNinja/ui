import assert from "node:assert/strict"
import puppeteer from "puppeteer"

import { localPage } from "./local-page.mjs"

const browser = await puppeteer.launch()
try {
  const p = await localPage(browser)
  const errors = []
  p.on("pageerror", (e) => errors.push(e.message))
  const click = async (text, root = ".am-preview") =>
    p.$eval(
      root,
      (node, label) => {
        const button = [...node.querySelectorAll("button")].find(
          (b) => b.textContent.trim() === label
        )
        if (!button) throw Error(label + " missing")
        button.click()
      },
      text
    )
  await p.setViewport({ width: 1360, height: 900 })
  await p.goto("http://localhost:4000/artifact#screens/press-room", {
    waitUntil: "networkidle2",
  })
  await p.waitForSelector(".am-pr-screen")
  assert.equal((await p.$$(".am-px-index button")).length, 5)
  await p.click('.am-px-tools a[href="#studio/press-room"]')
  const select = '[aria-label="Preview scene"]'
  await p.waitForSelector(select)
  await click("Sign")
  await p.type('[placeholder="Initials"]', "PX")
  await click("Save proof")
  await click("Clear")
  await click("Saved 1")
  await p.click(".am-pr-screen button:has(.am-pr-field)")
  await p.evaluate(() => {
    const native = URL.createObjectURL
    URL.createObjectURL = (b) => {
      window.file = b
      return native(b)
    }
    document.addEventListener(
      "click",
      (e) => {
        if (e.target.download) e.preventDefault()
      },
      true
    )
  })
  await click("SVG")
  assert.ok(
    await p.evaluate(async () => {
      const xml = await window.file.text()
      const doc = new DOMParser().parseFromString(xml, "image/svg+xml")
      return (
        !doc.querySelector("parsererror") &&
        doc.querySelectorAll("path").length > 5 &&
        xml.includes("PX") &&
        !xml.includes("var(")
      )
    })
  )
  await p.select(select, "Dispatch Inbox")
  await p.type(".am-dp textarea", "Test reply")
  await click("Note")
  await p.type(".am-dp textarea", "Local only")
  await click("Add note")
  await click("Reply")
  assert.equal(await p.$eval(".am-dp textarea", (e) => e.value), "Test reply")
  await click("Post reply")
  assert.equal((await p.$$(".am-dp-thread>div")).length, 3)
  await click("Resolve")
  await click("Done")
  assert.equal((await p.$$(".am-dp-ticket")).length, 2)
  await click("Reopen")
  await p.click('[aria-label="Restart preview"]')
  assert.equal((await p.$$(".am-dp-thread>div")).length, 1)
  const options = await p.$$eval(
    'optgroup:is([label="Screens"],[label="Blocks"],[label="Motion lab"]) option',
    (nodes) => nodes.map((n) => n.value)
  )
  assert.equal(options.length, 33)
  for (const width of [1360, 950, 768, 375, 320]) {
    await p.setViewport({ width, height: 900 })
    for (const name of options) {
      await p.select(select, name)
      const bad = await p.evaluate(async (title) => {
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r))
        )
        const issues = [
          ...document.querySelectorAll(
            "html,.am-workbench,.am-preview,.am-preview>.am-cell"
          ),
        ]
          .filter((n) => n.scrollWidth > n.clientWidth + 2)
          .map((n) => [n.className, n.scrollWidth, n.clientWidth])
        if (
          !document
            .querySelector(".am-px-index [aria-current]")
            ?.textContent.includes(title) ||
          !document.querySelector(".am-preview")?.children.length
        )
          issues.push("selection")
        return issues
      }, name)
      if (bad.length) errors.push([width, name, bad])
    }
    console.log(width, errors.slice(-2))
  }
  await p.evaluate(() => {
    location.hash = "blocks"
  })
  await p.waitForSelector(".am-px-board")
  assert.equal((await p.$$(".am-px-index button")).length, 10)
  assert.deepEqual(errors, [])
  console.log("33 Studio scenes, deep links, SVG, inbox and restart passed")
} finally {
  await browser.close()
}
