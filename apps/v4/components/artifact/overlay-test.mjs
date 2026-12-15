import assert from "node:assert/strict"

// Check actual portal geometry, including popovers with intrinsically wide tables.
export async function checkOverlays(page, widths) {
  const layers = [
    ["calendar", "Popover", "button", ".am-popup:not([hidden] *)", 340],
    ["drawer", "Marks", "button", ".am-tray", 704],
    ["dialog", "Form", "button", ".am-panel", 484],
    ["sheet", "Plate", "button", ".am-panel.side", 484],
    ["select", "Register", "button", ".am-popup:not([hidden] *)", 440],
    ["combobox", "Search", "button", ".am-popup:not([hidden] *)", 440],
    ["dropdown-menu", "Label", "button", ".am-menu", 440],
    ["popover", "Details", "button", ".am-popup:not([hidden] *)", 440],
    ["menubar", "Workspace", "button", ".am-menulist", 440],
    ["hover-card", "Research", "button", ".am-profile", 440],
    ["tooltip", "Label", "button", ".am-hint", 440],
  ]
  for (const width of widths) {
    const height = width === 480 ? 360 : 800
    await page.setViewport({ width, height })
    for (const [name, variant, element, panel, limit] of layers) {
      const selector =
        'section[data-component="' +
        name +
        '"][data-variant="' +
        variant +
        '"] ' +
        element
      await page.mouse.move(0, 0)
      await page.$eval(selector, (el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      if (name === "tooltip" || name === "hover-card")
        await page.hover(selector)
      else await page.click(selector)
      await page.waitForSelector(panel, { visible: true })
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve))
          )
      )
      const box = await page.$eval(panel, (el) => {
        const r = el.getBoundingClientRect()
        return [
          r.x,
          r.y,
          r.right,
          r.bottom,
          r.width,
          el.scrollWidth - el.clientWidth,
        ]
      })
      const [x, y, right, bottom, w, overflow] = box
      assert.ok(
        x >= -1 &&
          y >= -1 &&
          right <= width + 1 &&
          bottom <= height + 1 &&
          w <= limit + 1 &&
          overflow <= 2,
        name + " " + width + " " + box
      )
      if (name === "drawer") {
        assert.equal(Math.round(w), Math.min(width, 704))
        const region = ".am-tray [role=region]"
        if (height === 360) {
          await page.waitForSelector(".am-tray [data-orientation=vertical]>div")
          await page.focus(region)
          await page.keyboard.press("End")
          await page.waitForFunction(
            (s) => document.querySelector(s).scrollTop > 0,
            {},
            region
          )
          const track = await page.$eval(
            ".am-tray [data-orientation=vertical]>div",
            (el) => getComputedStyle(el).backgroundImage
          )
          assert.match(track, /linear-gradient/)
        }
        const action = await page.$eval(
          ".am-tray footer button",
          (el) => el.getBoundingClientRect().bottom
        )
        assert.ok(action <= height)
      }
      await page.keyboard.press("Escape")
      await page.mouse.move(1, 1)
      await page.waitForSelector(panel, { hidden: true })
    }
    console.log("Verified open layers", width)
  }
}
