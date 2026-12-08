"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/onair", label: "On Air" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const path = usePathname();

  return (
    <nav className="nav" aria-label="Primary">
      {LINKS.map((link) => {
        const active =
          link.href === "/"
            ? path === "/" || path === "/home-sanjay"
            : path === link.href || path.startsWith(`${link.href}/`);
        return (
          <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
