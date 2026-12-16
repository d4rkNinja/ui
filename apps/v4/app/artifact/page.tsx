import { Gallery } from "@/components/artifact/gallery"

import "@/components/pixelcn-fonts.css"
import "@/components/artifact/artifact.css"

export const metadata = {
  title: { absolute: "Artifact Modernism · Pixelcn" },
  description:
    "An interactive index of precision controls, printed graphics and editorial components.",
}
export default function Page() {
  return <Gallery />
}
