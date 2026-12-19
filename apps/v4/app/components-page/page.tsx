"use client"

import { ComponentPage } from "@/components/artifact/component-page"
import {
  useColorMode,
  useStoredTheme,
} from "@/components/artifact/stored-theme"
import { themeCSS } from "@/components/artifact/theme"

import "@/components/pixelcn-fonts.css"
import "@/components/artifact/artifact.css"
import "@/components/artifact/component-page.css"

export default function Page() {
  const { dark, switchTheme } = useColorMode()
  const theme = useStoredTheme()
  return (
    <main
      className="am"
      data-dark={dark}
      data-reduced-motion={theme.reduced || undefined}
    >
      <style>{themeCSS(theme)}</style>
      <ComponentPage dark={dark} switchTheme={switchTheme} />
    </main>
  )
}
