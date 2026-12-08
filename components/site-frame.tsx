import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MobileNavDrawer,
  MobileNavProvider,
  MobileNavScrim,
  MobileNavToggle,
} from "@/components/mobile-nav";
import { SiteNav } from "@/components/site-nav";
import { SITE } from "@/lib/content";
import { NewsletterForm } from "@/components/newsletter-form";
import { SocialLinks } from "@/components/social-links";

function NavActions() {
  return (
    <div className="float-nav-actions">
      <Link className="btn primary float-nav-book" href="/contact?intent=booking">
        Book the host
      </Link>
    </div>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <MobileNavProvider>
      <div className="shell">
        <div className="cube-scene">
          <MobileNavScrim />

          <div className="cube-track">
            <div className="cube-rig">
              <div className="cube-page">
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

                  <div className="mobile-nav">
                    <MobileNavToggle />
                  </div>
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
                      <SocialLinks className="stay-socials" />
                    </div>
                  </footer>
                </div>
              </div>

              <MobileNavDrawer />
            </div>
          </div>
        </div>
      </div>
    </MobileNavProvider>
  );
}
