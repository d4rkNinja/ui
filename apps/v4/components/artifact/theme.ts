const paper = {
  primary: "#13161a",
  secondary: "#dfeae4",
  accent: "#bdff62",
  paper: "#fffef9",
  ink: "#142825",
  fog: "#f3f4ee",
  stock: "#e9ede6",
  border: "#cdd6cf",
  green: "#136148",
  red: "#a92839",
  warning: "#824400",
  focus: "#096f64",
}
const night: typeof paper = {
  primary: "#bdff62",
  secondary: "#304640",
  accent: "#bdff62",
  paper: "#101c1b",
  ink: "#f4f6ed",
  fog: "#192927",
  stock: "#223632",
  border: "#3a504b",
  green: "#90eabe",
  red: "#ff909e",
  warning: "#ffca74",
  focus: "#7dddc6",
}
export const defaults = {
  light: paper,
  dark: night,
  thickness: 1,
  radius: 14,
  elevation: 0,
  intensity: 95,
  density: 24,
  contrast: 76,
  body: "Geist",
  heading: "Geist",
  mono: "Geist Mono",
  base: 13,
  scale: 100,
  weight: 400,
  bold: 600,
  tracking: -1,
  leading: 140,
  metadata: 11,
  numbers: "Tabular",
  height: 30,
  padding: 8,
  vertical: 4,
  gap: 4,
  layout: 12,
  icon: 14,
  input: 212,
  card: 12,
  nav: 32,
  speed: 100,
  enter: 200,
  exit: 150,
  easing: "Smooth",
  text: true,
  hover: 140,
  feedback: 100,
  reduced: false,
}
export type Theme = typeof defaults
export type PaletteKey = keyof typeof paper
export const presets: Record<string, Theme> = {
  "01 / Carbon": defaults,
  "02 / Blueprint": {
    ...defaults,
    light: {
      ...paper,
      ink: "#112447",
      primary: "#173eaf",
      fog: "#eef3fd",
      stock: "#dee7fa",
      secondary: "#dae5ff",
      accent: "#466dff",
      border: "#bacbe7",
    },
    dark: { ...night, primary: "#a6c3ff", fog: "#16203b", accent: "#729bff" },
    radius: 5,
    density: 32,
    heading: "Verdana",
  },
  "03 / Letterpress": {
    ...defaults,
    light: {
      ...paper,
      primary: "#87291c",
      ink: "#2a231e",
      paper: "#fffdf7",
      fog: "#f3efe5",
      stock: "#eae3d5",
      accent: "#ef502c",
      border: "#d8cdbd",
      secondary: "#ebe2d0",
    },
    dark: {
      ...night,
      primary: "#ffd4ac",
      paper: "#201915",
      fog: "#302921",
      accent: "#ff8359",
    },
    radius: 2,
    heading: "Georgia",
    density: 18,
    tracking: 0,
  },
  "04 / Newsprint": {
    ...defaults,
    light: {
      ...paper,
      primary: "#8f2d1e",
      secondary: "#ece3cf",
      accent: "#d9481f",
      paper: "#fffdf5",
      ink: "#221d16",
      fog: "#f4efe2",
      stock: "#eae2cf",
      border: "#d9cdb4",
      green: "#2f6b3a",
      red: "#a62b1f",
      warning: "#8a5a00",
      focus: "#2b4acb",
    },
    dark: {
      ...night,
      primary: "#ffb59d",
      secondary: "#363027",
      accent: "#ff7a52",
      paper: "#1d1a15",
      ink: "#f3ead9",
      fog: "#2a261e",
      stock: "#373126",
      border: "#574c3a",
      green: "#8fd19a",
      red: "#ff9a8a",
      warning: "#ffc46b",
      focus: "#9db4ff",
    },
    radius: 3,
    density: 16,
    heading: "Georgia",
    tracking: 0,
  },
  "05 / Cobalt Screen": {
    ...defaults,
    light: {
      ...paper,
      primary: "#1d3fb8",
      secondary: "#d7e2ff",
      accent: "#ff6432",
      paper: "#ffffff",
      ink: "#0e1e4b",
      fog: "#edf1fc",
      stock: "#dbe4fa",
      border: "#b9c8ec",
      green: "#0f7a4d",
      red: "#b4233a",
      warning: "#8a5a00",
      focus: "#2743c7",
    },
    dark: {
      ...night,
      primary: "#9db4ff",
      secondary: "#1e2e57",
      accent: "#ff7a4d",
      paper: "#0b1226",
      ink: "#e7edff",
      fog: "#16213f",
      stock: "#22345f",
      border: "#33477a",
      green: "#6fe3b0",
      red: "#ff8f9d",
      warning: "#ffc46b",
      focus: "#8fa8ff",
    },
    radius: 6,
    density: 30,
  },
}
export const ranges = {
  thickness: [1, 3],
  radius: [0, 28],
  elevation: [0, 6],
  intensity: [0, 100],
  density: [12, 48],
  contrast: [60, 100],
  base: [12, 18],
  scale: [80, 125],
  weight: [300, 600, 50],
  bold: [500, 900, 50],
  tracking: [-5, 5],
  leading: [115, 170],
  metadata: [10, 14],
  height: [30, 48],
  padding: [8, 20, 4],
  vertical: [4, 8, 4],
  gap: [4, 12, 4],
  layout: [12, 28, 4],
  icon: [13, 21],
  input: [160, 380],
  card: [12, 32, 4],
  nav: [32, 54],
  speed: [50, 200, 10],
  enter: [80, 500, 10],
  exit: [60, 400, 10],
  hover: [0, 360, 10],
  feedback: [0, 150, 5],
}
const fonts = [
  "Geist",
  "Arial",
  "Georgia",
  "Verdana",
  "Trebuchet MS",
  "system-ui",
  "sans-serif",
  "serif",
]
export const options = {
  body: fonts,
  heading: fonts,
  mono: ["Geist Mono", "Consolas", "Courier New", "monospace"],
  numbers: ["Tabular", "Proportional", "Mono"],
  easing: ["Smooth", "Linear", "Snappy"],
}
const legacySpacing = {
  padding: [6, 18],
  vertical: [1, 8],
  gap: [4, 14],
  layout: [10, 28],
  card: [10, 30],
}
const unit = 4
const snap = (value: number) => Math.round(value / unit) * unit

// Fixed steps keep artwork and control geometry stable when density changes.
// Each outer group gets more separation than its children.
export function spacingTokens(t: Theme): Record<string, string> {
  const related = snap(t.gap)
  const fields = related + unit
  const group = Math.max(snap(t.layout), fields + unit)
  const panel = snap(t.card)
  const values = {
    ...Object.fromEntries(
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 20, 24, 35].map((step) => [
        "space-" + step,
        step * unit,
      ])
    ),
    "gap-label": unit,
    "gap-related": related,
    "gap-fields": fields,
    "layout-gap": snap(t.layout),
    "gap-group": group,
    "gap-section": group + 2 * unit,
    "pad-x": snap(t.padding),
    "pad-y": snap(t.vertical),
    "card-pad": panel,
    "inset-nested": panel - unit,
    "tree-indent": fields,
  }
  return Object.fromEntries(
    Object.entries(values).map(([name, n]) => [name, n + "px"])
  )
}
export function parseTheme(input: unknown) {
  // A design-token export carries the editable preset alongside derived CSS.
  // Recalculate the latter locally, even when the file includes both modes.
  const value =
    input && typeof input === "object" && "preset" in input
      ? input.preset
      : input
  const t = JSON.parse(JSON.stringify(defaults)) as Theme
  if (!value || typeof value !== "object") throw Error("Invalid preset")
  for (const key of Object.keys(t) as (keyof Theme)[]) {
    const v = Object.hasOwn(value, key) ? (value as Theme)[key] : undefined
    if (key === "light" || key === "dark") {
      for (const color of Object.keys(paper) as PaletteKey[]) {
        const c = (v as typeof paper)?.[color]
        if (typeof c !== "string" || !/^#[0-9a-f]{6}$/i.test(c))
          throw Error("Invalid pigment")
        t[key][color] = c
      }
    } else if (typeof v === "number" && Object.hasOwn(ranges, key)) {
      const [min, max] = ranges[key as keyof typeof ranges]
      // Preserve older Studio files whose spacing sliders used single pixels.
      const spacing = legacySpacing[key as keyof typeof legacySpacing]
      const [low, high] = spacing ?? [min, max]
      if (
        !Number.isInteger(v) ||
        v < Math.min(low, min) ||
        v > Math.max(high, max)
      )
        throw Error("Invalid dimension")
      Object.assign(t, {
        [key]: spacing ? Math.max(min, Math.min(max, snap(v))) : v,
      })
    } else if (
      (typeof v === "string" &&
        options[key as keyof typeof options]?.includes(v)) ||
      (typeof v === "boolean" && typeof defaults[key] === "boolean")
    )
      Object.assign(t, { [key]: v })
    else throw Error("Invalid setting")
  }
  return t
}
export function luminance(hex: string) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)!
    .map((pair) => parseInt(pair, 16) / 255)
    .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function variables(t: Theme, dark = false) {
  const c = dark ? t.dark : t.light
  const px = (n: number) => Number(n.toFixed(2)) + "px",
    ms = (n: number) => Math.round(t.reduced ? 0 : (n * 100) / t.speed) + "ms"
  const ease = {
    Smooth: "cubic-bezier(.22,.61,.36,1)",
    Linear: "linear",
    Snappy: "cubic-bezier(.16,1,.3,1)",
  }[t.easing]!
  const em = (n: number) => Number(n.toFixed(4)) + "em"
  const strength = t.reduced ? 0 : t.feedback / 100
  const v: Record<string, string> = {
    // Shared foundations and component roles must travel with exported tokens.
    "scroll-size": "var(--space-3)",
    "scroll-mark": "var(--space-2)",
    "scroll-track": "color-mix(in srgb, var(--ink) 8%, var(--paper))",
    "scroll-thumb":
      "linear-gradient( var(--coral) 0 var(--scroll-mark), var(--ink) var(--scroll-mark) 100% )",
    "drawer-width": "calc(16 * var(--control-large))",
    "popup-width": "calc(10 * var(--control-large))",
    "calendar-width": "calc(7 * var(--control-large) + 2 * var(--space-4))",
    "popup-gutter": "var(--space-2)",
    unit: "0.25rem",
    "touch-input-size": "1rem",
    rule: "2px",
    "mark-small": "calc(var(--unit) / 2)",
    "mark-medium": "calc(1.5 * var(--unit))",
    "leading-tight": String(
      Number(Math.max(1, t.leading / 100 - 0.35).toFixed(2))
    ),
    "tracking-tight": em(t.tracking / 100 - 0.045),
    "tracking-mono": "0.02em",
    stroke: "1.8",
    disabled: "0.44",
    "label-opacity": String(Number((1 - 0.22 * strength).toFixed(3))),
    "presence-buffer": "calc(1s / 60)",
    rest: "1",
    "field-fill": "color-mix(in srgb, var(--ink) 8%, transparent)",
    "field-hover": "color-mix(in srgb, var(--ink) 12%, transparent)",
    "field-focus": "var(--paper)",
    "handle-press": String(1 + strength * 0.05),
    "compact-scale": String(1 - strength * 0.03),
    "enter-scale": "var(--compact-scale)",
    hidden: "0",
    shift: "var(--space-1)",
    lift: "var(--space-2)",
    origin: "center",
    "indicator-motion": "transform var(--motion) var(--ease)",
    arrival:
      "opacity var(--float-time) var(--ease-fade), transform var(--panel-time) var(--ease-enter)",
    "ink-motion":
      "color var(--ink-time) var(--ease-fade), background-color var(--ink-time) var(--ease-fade)",
    feedback:
      "opacity var(--press) var(--ease), transform var(--press) var(--ease)",
    "layer-local": "5",
    "layer-veil": "100",
    "layer-panel": "110",
    "layer-popover": "150",
    "layer-toast": "190",
    success: "var(--green)",
    error: "var(--red)",
    info: "var(--focus)",
    hover: "color-mix(in srgb, var(--ink) 10%, transparent)",
    selected: "var(--lilac)",
    dot: "2px",
    "mark-large": "calc(2.5 * var(--unit))",
    indicator: "var(--icon)",
    "form-width": "52rem",
    scrim: "#16141950",
    shade: "#1414141c",
    "print-ink": "#19191a",
    "tracking-display": em(t.tracking / 100 - 0.06),
    "leading-display": String(
      Number(Math.max(0.98, t.leading / 100 - 0.42).toFixed(2))
    ),
    "reduced-motion": t.reduced ? "1" : "0",
    ...c,
    "on-primary": luminance(c.primary) > 0.179 ? "#000000" : "#ffffff",
    "on-accent": luminance(c.accent) > 0.179 ? "#000000" : "#ffffff",
    coral: c.accent,
    orange: c.accent,
    line: c.border,
    quiet: c.border,
    lilac: c.secondary,
    rose: "color-mix(in srgb,var(--coral) 8%,var(--fog))",
    mint: "color-mix(in srgb,var(--green) 9%,var(--fog))",
    olive: "var(--stock)",
    acid: "color-mix(in srgb,var(--coral) 26%,white)",
    gray: "color-mix(in srgb,var(--ink) " + t.contrast + "%,var(--paper))",
    hairline: px(t.thickness),
    "sheet-radius": px(t.radius),
    "control-radius": px(t.radius / 2),
    "menu-shadow": t.elevation
      ? "var(--shadow)"
      : "0 var(--space-2) var(--space-6) var(--shade)",
    shadow: t.elevation
      ? "0 " +
        px(t.elevation * 2) +
        " " +
        px(t.elevation * 10) +
        " var(--shade)"
      : "none",
    pattern: String(t.intensity / 100),
    density: String(t.density),
    pitch: px(192 / t.density),
    "font-sans": t.body + ", sans-serif",
    "font-heading": t.heading + ", sans-serif",
    mono: t.mono + ", monospace",
    "text-body": px(t.base),
    "text-regular": px(t.base),
    "text-small": px(t.base - 1),
    "text-caption": px(t.base - 2),
    "text-micro": px(t.metadata),
    "weight-normal": String(t.weight),
    "weight-medium": String((t.weight + t.bold) / 2),
    "weight-bold": String(t.bold),
    "tracking-body": t.tracking / 100 + "em",
    "leading-body": String(t.leading / 100),
    "number-font": t.numbers === "Mono" ? "var(--mono)" : "var(--font-sans)",
    numeric:
      t.numbers === "Proportional" ? "proportional-nums" : "tabular-nums",
    "control-medium": px(
      Math.max(
        t.height,
        Math.ceil(((t.base - 1) * t.leading) / 100) + t.thickness * 2
      )
    ),
    "control-small": px(
      Math.max(
        t.height - 4,
        Math.ceil(((t.base - 2) * t.leading) / 100) + t.thickness * 2
      )
    ),
    "control-large": px(Math.max(44, t.height + 6)),
    ...spacingTokens(t),
    "icon-small": px(t.icon),
    icon: px(t.icon + 2),
    "field-width": px(t.input),
    "nav-height": px(t.nav),
    ease,
    "ease-enter": ease,
    "ease-exit": ease,
    "ease-move": ease,
    "ease-fade": ease,
    "ease-edge": ease,
    "label-time": ms(t.text ? 160 : 0),
    "label-drop": px(1.5 * strength),
    "motion-strength": String(strength),
    pressed: String(1 - strength * 0.02),
    press: ms(120),
    release: ms(100),
    fast: ms(t.hover),
    menu: ms(160),
    "ink-time": ms(t.hover),
    motion: ms(200),
    slow: ms(250),
    stagger: ms(30),
    cycle: ms(1400),
    "float-time": ms(t.enter),
    "panel-time": ms(t.enter),
    "edge-time": ms(t.enter * 1.25),
    "exit-time": ms(t.exit),
  }
  for (const [key, n] of Object.entries({
    lead: 15,
    title: 20,
    heading: 19,
    display: 24,
    large: 28,
    hero: 32,
    number: 36,
    masthead: 38,
  }))
    v["text-" + key] = px((((n * t.scale) / 100) * t.base) / 14)
  return v
}
function rule(selector: string, values: Record<string, string>) {
  return (
    selector +
    " {\n" +
    Object.entries(values)
      .map(([key, val]) => "  --" + key + ": " + val + ";")
      .join("\n") +
    "\n}"
  )
}
// Keep size aliases scoped. A nested control can override its parent's size
// without overriding the palette or opting out of coarse-pointer sizing.
const sizeAliases = {
  '.am, .am [data-size="medium"]': {
    "control-height": "var(--control-medium)",
    "control-pad": "var(--pad-x)",
    "control-font": "var(--text-small)",
    "control-icon": "var(--icon-small)",
    "control-gap": "var(--gap-related)",
  },
  '.am[data-size="small"], .am [data-size="small"]': {
    "control-height": "var(--control-small)",
    "control-pad": "max(var(--space-1), calc(var(--pad-x) - var(--space-1)))",
    "control-font": "var(--text-caption)",
    "control-icon": "calc(var(--icon-small) - var(--rule))",
    "control-gap": "var(--gap-label)",
  },
  '.am[data-size="large"], .am [data-size="large"]': {
    "control-height": "var(--control-large)",
    "control-pad": "calc(var(--pad-x) + var(--space-1))",
    "control-font": "var(--text-regular)",
    "control-icon": "var(--icon)",
    "control-gap": "var(--gap-related)",
  },
}
const coarseSelector = ".am, .am[data-size], .am [data-size]"
const coarseAliases = { "control-height": "var(--control-large)" }
const sizeCSS = [
  ...Object.entries(sizeAliases).map(([selector, values]) =>
    rule(selector, values)
  ),
  "@media (pointer: coarse) {" + rule(coarseSelector, coarseAliases) + "}",
].join("\n")

const lightDefaults = variables(defaults)
const darkDefaults = new Set(
  Object.entries(variables(defaults, true))
    .filter(([name, value]) => lightDefaults[name] !== value)
    .map(([name]) => name)
)
const darkSelector =
  ":root:has(.am[data-dark=true]) .am, :root:has(.am[data-dark=true]) .am-veil, :root:has(.am-gallery[data-dark=true])"
const reducedSelector = ".am *, .am, .am-veil, .am *::after, .am *::before"
export function themeCSS(t: Theme, standalone = false) {
  const light = variables(t)
  // A custom theme may use the same pigment in both modes. Explicitly
  // override the bundled dark defaults even when both colors match.
  const dark = Object.fromEntries(
    Object.entries(variables(t, true)).filter(
      ([key, value]) =>
        light[key] !== value || (!standalone && darkDefaults.has(key))
    )
  )
  return [
    sizeCSS,
    rule(
      standalone
        ? ".am, .am-veil, :where(:root:has(.am-gallery))"
        : ":root .am, :root .am-veil, :root:has(.am-gallery)",
      light
    ),
    rule(darkSelector, dark),
    ...(t.reduced
      ? [
          reducedSelector +
            " {animation:none!important;transition:none!important;scroll-behavior:auto!important}",
        ]
      : []),
  ].join("\n")
}
export const install =
  "npm install react@19 react-dom@19 @base-ui/react cmdk embla-carousel-react input-otp lucide-react radix-ui react-day-picker@9 react-resizable-panels@4 sonner vaul"
export function siteTokens(t: Theme, dark: boolean) {
  const c = variables(t, dark)
  return {
    background: c.paper,
    foreground: c.ink,
    card: c.fog,
    "card-foreground": c.ink,
    popover: c.paper,
    "popover-foreground": c.ink,
    primary: c.primary,
    "primary-foreground": c["on-primary"],
    secondary: c.secondary,
    "secondary-foreground": c.ink,
    muted: c.stock,
    "muted-foreground":
      "color-mix(in srgb, " + c.ink + " " + t.contrast + "%, " + c.paper + ")",
    accent: c.accent,
    "accent-foreground": c["on-accent"],
    destructive: c.red,
    border: c.line,
    input: c.line,
    ring: c.focus,
    radius: c["control-radius"],
  }
}
export function formats(t: Theme) {
  const css = themeCSS(t)
  const properties = (values: Record<string, string>) =>
    Object.fromEntries(
      Object.entries(values).map(([key, value]) => ["--" + key, value])
    )
  const mapped = (dark: boolean) => siteTokens(t, dark)
  const json = (v: unknown) => JSON.stringify(v, null, 2)
  return {
    "Theme preset": json(t),
    "CSS variables": css,
    "Design tokens": json({
      light: variables(t),
      dark: variables(t, true),
      sizes: sizeAliases,
      coarse: coarseAliases,
      preset: t,
    }),
    "Tailwind v4":
      css +
      "\n" +
      rule(":root", mapped(false)) +
      "\n" +
      rule(".dark", mapped(true)) +
      "\n" +
      rule(
        "@theme inline",
        Object.fromEntries(
          Object.keys(mapped(false)).map((k) => [
            k === "radius" ? "radius-md" : "color-" + k,
            "var(--" + k + ")",
          ])
        )
      ),
    shadcn: json({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "artifact",
      type: "registry:theme",
      cssVars: { light: mapped(false), dark: mapped(true) },
      css: {
        ...(t.reduced
          ? {
              [reducedSelector]: {
                animation: "none!important",
                transition: "none!important",
                "scroll-behavior": "auto!important",
              },
            }
          : {}),
        ...Object.fromEntries(
          Object.entries(sizeAliases).map(([selector, values]) => [
            selector,
            properties(values),
          ])
        ),
        "@media (pointer: coarse)": {
          [coarseSelector]: properties(coarseAliases),
        },
        ":root .am, :root .am-veil, :root:has(.am-gallery)": properties(
          variables(t)
        ),
        [darkSelector]: properties(variables(t, true)),
      },
    }),
  }
}
