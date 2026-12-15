"use client"

import { useStoredTheme } from "./stored-theme"
import { siteTokens, variables } from "./theme"

// Share the palette and typography with the host documentation without changing
// the standalone shadcn registry examples or the theme designer's own variables.
export function PublicationTheme() {
  const t = useStoredTheme()
  function palette(dark: boolean) {
    const v = variables(t, dark)
    return Object.entries({
      ...siteTokens(t, dark),
      surface: v.fog,
      "surface-foreground": v.ink,
      "font-heading": v["font-heading"],
      "font-sans": v["font-sans"],
      "font-mono": v.mono,
      "header-height": "calc(" + v["nav-height"] + " + " + v["space-4"] + ")",
      "page-padding": v["space-4"],
      "page-size": v["text-body"],
      "page-title": v["text-display"],
      "page-label": v["text-micro"],
      "page-weight": v["weight-bold"],
      "page-tracking": v["tracking-body"],
      "page-leading": v["leading-body"],
      "page-rule": v.hairline,
      "page-radius": v["sheet-radius"],
    })
      .map(([k, value]) => "--" + k + ":" + value + ";")
      .join("")
  }
  return (
    <style>{`
 [data-publication]{${palette(false)}font-family:var(--font-sans);color:var(--foreground);letter-spacing:var(--page-tracking)}
 .dark [data-publication]{${palette(true)}}
 [data-publication]>header{border-bottom:var(--page-rule) solid var(--border)}
 [data-publication]>header nav a:first-child{font-weight:900;letter-spacing:-.06em;font-size:1.2em}
 [data-publication]>header nav a[href*="#studio"]:before{content:"";display:block;width:.6em;height:.6em;background:var(--accent);border-radius:100%}
 [data-publication] [data-slot=docs]{font-size:var(--page-size);line-height:var(--page-leading)}
 [data-publication] [data-slot=docs] h1{font:var(--page-weight) var(--page-title)/1.1 var(--font-heading);letter-spacing:-.055em}
 [data-publication] [data-slot=docs] h1:before{content:"PX / DOCUMENTATION";display:block;font:var(--page-label)/1.4 var(--font-mono);letter-spacing:.04em;margin-bottom:var(--page-padding);padding-inline-start:.8em;border-inline-start:.6em solid var(--accent)}
 [data-publication] [data-slot=docs] :is(h2,h3){font-family:var(--font-heading);letter-spacing:-.035em}
 [data-publication] [data-slot=docs] pre{border-radius:var(--page-radius);font-family:var(--font-mono)}
 [data-publication] [data-slot=docs] [data-slot=sidebar-group-label]{font-family:var(--font-mono);text-transform:uppercase;font-size:var(--page-label)}
 `}</style>
  )
}
