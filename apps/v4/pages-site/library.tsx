import { createRoot } from "react-dom/client"

import "./base.css"
import "../components/pixelcn-fonts.css"
import "../components/artifact/artifact.css"
import { Gallery } from "../components/artifact/gallery"

createRoot(document.getElementById("root")!).render(<Gallery />)
