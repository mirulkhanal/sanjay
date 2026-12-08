"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, navLinkActive } from "@/lib/content";

export function SiteNav() {
  const path = usePathname();

  return (
    <nav className="nav" aria-label="Primary">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={navLinkActive(link.href, path) ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
