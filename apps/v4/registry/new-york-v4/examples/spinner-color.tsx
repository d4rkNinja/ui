import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function SpinnerColor() {
  return (
    <div className="flex items-center gap-6">
      <Spinner className="size-6 text-muted-foreground" />
      <Spinner className="size-6 text-foreground" />
      <Spinner className="size-6 text-destructive" />
      <Spinner className="size-6 text-muted-foreground/60" />
      <Spinner className="size-6 text-foreground/80" />
    </div>
  )
}
