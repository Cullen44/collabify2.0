import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = {
  Product: [
    { label: "Flash Board",     href: "/flash" },
    { label: "Campaigns",       href: "/campaigns" },
    { label: "UGC Marketplace", href: "/ugc" },
    { label: "Emerging Talent", href: "/emerging" },
    { label: "Smart Match",     href: "/match" },
  ],
  Company: [
    { label: "About",   href: "/about" },
    { label: "Blog",    href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Press",   href: "/press" },
  ],
  Legal: [
    { label: "Privacy Policy",  href: "/privacy" },
    { label: "Terms of Service",href: "/terms" },
    { label: "Cookie Policy",   href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container-page py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="gradient-text text-xl font-bold">Collabify</p>
            <p className="mt-2 text-sm text-muted-foreground">
              The all-in-one influencer collaboration platform.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <p className="text-sm font-semibold">{category}</p>
              <ul className="mt-3 space-y-2">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-muted-foreground hover:text-foreground">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Collabify. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
