"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { PAGES_NEW } from "@/lib/docs"
import { Button } from "@/registry/new-york-v4/ui/button"

export function MainNav({
  items,
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  items: { href: string; label: string }[]
}) {
  const pathname = usePathname()

  return (
    <nav className={cn("items-center gap-0", className)} {...props}>
      {items.map((item) => (
        <Button
          key={item.href}
          variant="ghost"
          asChild
          size="sm"
          className="px-2.5"
        >
          <Link
            href={item.href}
            data-active={pathname === item.href}
            data-new={PAGES_NEW.includes(item.href)}
            className="relative items-center text-muted-foreground transition-colors duration-150 after:absolute after:inset-x-2 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-150 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground hover:after:scale-x-100 data-[active=true]:text-foreground data-[active=true]:after:scale-x-100"
          >
            {item.label}
          </Link>
        </Button>
      ))}
    </nav>
  )
}
