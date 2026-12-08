import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SITE, SOCIAL } from "@/lib/content";
import { NewsletterForm } from "@/components/newsletter-form";

function NavActions() {
  return (
    <div className="float-nav-actions">
      <Link className="btn primary float-nav-book" href="/contact?intent=booking">
        Book the host
      </Link>
    </div>
  );
}

function MobilePanel() {
  return (
    <div className="float-nav-panel">
      <SiteNav />
      <NavActions />
      <ul className="socials">
        {SOCIAL.map((item) => (
          <li key={item.href}>
            <a href={item.href} rel="noopener noreferrer">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <header className="float-nav">
        <Link href="/" className="brand" aria-label="Sanjay Silwal Gupta, home">
          <Image
            src="/media/logo.png"
            alt=""
            width={1034}
            height={123}
            priority
          />
        </Link>

        <div className="float-nav-desktop">
          <SiteNav />
          <NavActions />
        </div>

        <details className="float-nav-mobile">
          <summary>
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className="float-nav-burger">
              <i />
              <i />
              <i />
            </span>
          </summary>
          <MobilePanel />
        </details>
      </header>

      <div className="maincol">
        {children}
        <footer className="footer stay-band">
          <div className="stay-copy">
            <p className="kicker">Three episodes a week</p>
            <h2>Stay on air</h2>
            <p className="muted">
              Drop your email and we&apos;ll open a note to the studio so you can
              join the new-episode list.
            </p>
            <NewsletterForm />
          </div>
          <div className="stay-meta">
            <p className="stay-label">Studio</p>
            <a className="stay-email" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <p className="muted stay-city">{SITE.city}</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
