import type { Metadata } from "next"

import MotionPage from "./(app)/(root)/motion-page"

export const metadata: Metadata = {
  title: "Pixelcn motion system",
  description:
    "Live documentation for the centralized pixelcn motion system: shared timing, trigger-anchored overlays, clean exits, micro-interactions, performance limits, and reduced-motion behavior.",
}

export default function IndexPage() {
  return <MotionPage />
}
