import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

export function Announcement() {
  return (
    <Link
      href="/docs/changelog"
      className="group inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:underline"
    >
      Trace, Code Block and AI Elements{" "}
      <ArrowRightIcon className="size-4 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
    </Link>
  )
}
