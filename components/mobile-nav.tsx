"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialLinks } from "@/components/social-links";
import { NAV_LINKS, navLinkActive } from "@/lib/content";

type MobileNavContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

const MobileNavContext = createContext<MobileNavContextValue | null>(null);

export function MobileNavProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const cubeMs = 820;

    function lockScroll() {
      const scrollY = window.scrollY;
      root.dataset.cubeScrollY = String(scrollY);
      // Keep the current viewport slice visible after .cube-scene goes fixed,
      // and pin the cube pivot to the viewport (not mid-document on tall pages).
      root.style.setProperty("--cube-scroll-y", `${scrollY}px`);
      body.style.overflow = "hidden";
      body.style.position = "fixed";
      body.style.top = `-${scrollY}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
    }

    function unlockScroll() {
      const scrollY = Number(root.dataset.cubeScrollY || "0");
      body.style.overflow = "";
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      root.style.removeProperty("--cube-scroll-y");
      delete root.dataset.cubeScrollY;
      window.scrollTo(0, scrollY);
    }

    if (open) {
      root.classList.remove("nav-cube-closing");
      lockScroll();
      root.classList.add("nav-cube-open");

      function onKey(event: KeyboardEvent) {
        if (event.key === "Escape") setOpen(false);
      }

      window.addEventListener("keydown", onKey);
      return () => {
        // Keep scroll locked through the close animation; unlock there.
        window.removeEventListener("keydown", onKey);
      };
    }

    // Keep scene fixed + perspective through the close roll so the page
    // settles flat instead of picking up a residual tilt/jump.
    if (root.classList.contains("nav-cube-open")) {
      root.classList.remove("nav-cube-open");
      root.classList.add("nav-cube-closing");
      const timer = window.setTimeout(() => {
        root.classList.remove("nav-cube-closing");
        unlockScroll();
      }, cubeMs);
      return () => {
        window.clearTimeout(timer);
        root.classList.remove("nav-cube-closing");
        unlockScroll();
      };
    }

    root.classList.remove("nav-cube-open", "nav-cube-closing");
  }, [open]);

  const toggle = useCallback(() => setOpen((value) => !value), []);
  const value = useMemo(() => ({ open, setOpen, toggle }), [open, toggle]);

  return (
    <MobileNavContext.Provider value={value}>{children}</MobileNavContext.Provider>
  );
}

function useMobileNav() {
  const context = useContext(MobileNavContext);
  if (!context) {
    throw new Error("useMobileNav must be used within MobileNavProvider");
  }
  return context;
}

export function MobileNavToggle() {
  const { open, toggle } = useMobileNav();

  return (
    <button
      type="button"
      className={`mobile-nav-toggle ${open ? "is-open" : ""}`}
      aria-expanded={open}
      aria-controls="mobile-nav-drawer"
      onClick={toggle}
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <span aria-hidden="true" className="mobile-nav-burger">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}

export function MobileNavScrim() {
  const { open, setOpen } = useMobileNav();

  return (
    <div
      className={`mobile-nav-scrim ${open ? "is-open" : ""}`}
      aria-hidden={!open}
      onClick={() => setOpen(false)}
    />
  );
}

export function MobileNavDrawer() {
  const { open, setOpen } = useMobileNav();
  const pathname = usePathname();
  const titleId = useId();

  return (
    <aside
      id="mobile-nav-drawer"
      className="mobile-nav-drawer"
      aria-labelledby={titleId}
      aria-hidden={!open}
    >
      <div className="mobile-nav-drawer-inner">
        <div className="mobile-nav-drawer-top">
          <p id={titleId} className="mobile-nav-kicker">
            Menu
          </p>
          <button
            type="button"
            className="mobile-nav-close"
            onClick={() => setOpen(false)}
          >
            <span className="sr-only">Close menu</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="mobile-nav-links" aria-label="Primary">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={navLinkActive(link.href, pathname) ? "page" : undefined}
              style={{ "--link-i": index } as CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-nav-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mobile-nav-footer">
          <Link
            className="btn primary mobile-nav-book"
            href="/contact?intent=booking"
            onClick={() => setOpen(false)}
          >
            Book the host
          </Link>
          <SocialLinks compact />
        </div>
      </div>
    </aside>
  );
}
