"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Megaphone, ShoppingBag, Star, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Flash Board",       href: "/flash",     icon: Zap,         pillar: "flash" },
  { label: "Campaigns",         href: "/campaigns", icon: Megaphone,   pillar: "campaign" },
  { label: "UGC Marketplace",   href: "/ugc",       icon: ShoppingBag, pillar: "ugc" },
  { label: "Emerging Talent",   href: "/emerging",  icon: Star,        pillar: "emerging" },
  { label: "Smart Match",       href: "/match",     icon: Sparkles,    pillar: "match" },
] as const;

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="gradient-text text-xl font-bold">
          Collabify
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                pathname.startsWith(href)
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
