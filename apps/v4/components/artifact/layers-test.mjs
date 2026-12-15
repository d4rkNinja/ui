import assert from "node:assert/strict"

// Begin with fresh specimens in #proofs.
export async function checkLayers(page) {
  const proof = (name, variant) =>
    `section[data-component="${name}"][data-variant="${variant}"] `
  const center = (selector) =>
    page.$eval(selector, (el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
  const click = async (selector) => {
    await center(selector)
    await page.click(selector)
  }
  const key = (name) => page.keyboard.press(name)
  const visible = (selector) =>
    page.waitForSelector(selector, { visible: true })
  const closed = (selector) => page.waitForSelector(selector, { hidden: true })
  const contains = (selector, text) =>
    page.waitForFunction(
      (s, t) => document.querySelector(s)?.textContent.includes(t),
      {},
      selector,
      text
    )
  const withinScreen = async (selector) => {
    await visible(selector)
    await page.waitForFunction(
      (s) => {
        const el = document.querySelector(s)
        if (!el) return false
        const { left, top, right, bottom } = el.getBoundingClientRect()
        return (
          left >= -1 &&
          right <= innerWidth + 1 &&
          top >= -1 &&
          bottom <= innerHeight + 1 &&
          el.scrollWidth <= el.clientWidth + 1
        )
      },
      {},
      selector
    )
  }
  const accordion = proof("accordion", "First open")
  await click(accordion + "button")
  await key("ArrowDown")
  await key("Enter")
  await contains(
    accordion + "[role=region][data-state=open]",
    "Two impressions"
  )
  const fold = proof("collapsible", "Closed")
  await click(fold + "button")
  await visible(fold + "[aria-expanded=true]")
  assert.ok(await page.$(proof("collapsible", "Disabled") + "button:disabled"))
  assert.ok(await page.$(proof("alert", "Attention") + "[role=alert]"))
  assert.equal(
    (await page.$$(proof("avatar", "Sizes") + ".am-avatar[data-size]")).length,
    3
  )
  const slides = proof("carousel", "Finite")
  await click(slides + "[aria-label='Next slide']")
  await key("ArrowRight")
  await visible(slides + "[aria-label='Next slide']:disabled")
  await contains(slides + "figure[aria-hidden=false]", "Orbit")
  const sidebar = proof("sidebar", "Expanded")
  await click(sidebar + "[title=Plates]")
  await click(sidebar + "[aria-label='Toggle sidebar']")
  await visible(
    sidebar + "[data-compact=true] [title=Plates][aria-current=true]"
  )
  const tabs = proof("tabs", "Production")
  await click(tabs + "[role=tab]")
  await key("ArrowRight")
  await contains(tabs + "[role=tabpanel][data-state=active]", "Two impressions")
  const divider = proof("resizable", "Compare") + "[role=separator]"
  await center(divider)
  await page.focus(divider)
  const left = await page.$eval(
    divider,
    (el) => el.getBoundingClientRect().left
  )
  await key("ArrowRight")
  await page.waitForFunction(
    (s, x) => document.querySelector(s).getBoundingClientRect().left > x,
    {},
    divider,
    left
  )
  const area = proof("scroll-area", "Proofs") + "[role=region]"
  await center(area)
  await page.focus(area)
  await key("End")
  await page.waitForFunction(
    (s) => document.querySelector(s).scrollTop > 0,
    {},
    area
  )

  for (const [name, variant, panel] of [
    ["dialog", "Form", ".am-panel"],
    ["alert-dialog", "Discard", ".am-confirm"],
    ["drawer", "Format", ".am-tray"],
    ["command", "Search", ".am-palette"],
    ["command", "Empty", ".am-palette"],
    ["sheet", "Plate", ".am-panel.side"],
    ["hover-card", "Research", ".am-profile"],
    ["dropdown-menu", "Label", ".am-menu"],
    ["menubar", "Workspace", ".am-menulist"],
    ["context-menu", "Proof", ".am-context-list"],
    ["popover", "Details", ".am-popup[aria-label='Print details']"],
    ["tooltip", "Label", ".am-hint"],
    ["toast", "Success", ".am-toasts"],
    ["sonner", "Warning", ".am-sonner [data-sonner-toast]"],
  ]) {
    const root = proof(name, variant)
    const trigger = root + "button"
    await page.mouse.move(1, 1)
    await center(trigger)
    if (name === "tooltip") await page.hover(trigger)
    else if (name === "hover-card") await page.focus(trigger)
    else if (name === "context-menu")
      await page.click(trigger, { button: "right" })
    else await page.click(trigger)
    await withinScreen(panel)
    if (name === "command" && variant === "Search") {
      await page.type(".am-palette input", "Orbit")
      await visible(
        ".am-palette [cmdk-item][aria-selected=true][data-value=Orbit]"
      )
      await key("Enter")
      await contains(root + "h3", "Orbit")
    } else if (name === "alert-dialog") {
      await visible(panel + " button:focus")
      assert.equal(
        await page.$eval(panel + " button:focus", (el) => el.textContent),
        "Cancel"
      )
      await click(panel + " button:last-child")
      await contains(root + "button", "Restore")
      await click(root + "button")
    } else if (["dropdown-menu", "context-menu", "menubar"].includes(name)) {
      await page.click(panel + " .am-option")
      await contains(root + "output", "02")
    } else if (name === "sonner" || name === "toast") {
      await page.click(panel + " button")
      await closed(panel + " button")
      continue
    } else {
      if (name === "command") await visible(panel + " [cmdk-empty]")
      if (name === "dialog") {
        await page.$eval(panel + " input", (el) => el.select())
        await page.keyboard.type("Print archive")
        await page.click(panel + " button[type=submit]")
        await contains(panel + " [role=status]", "Name saved")
        await contains(root + "h3", "Print archive")
      }
      if (name === "drawer") {
        await page.click(panel + " [role=radio]:not([aria-checked=true])")
        await contains(root + "h3", "SVG")
      }
      await key("Escape")
    }
    await closed(panel)
  }
}
