import type { CSSProperties } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { INTENTS, SITE, isIntent, type IntentId } from "@/lib/content";
import { breadcrumbJsonLd, contactPageJsonLd } from "@/lib/seo";
import { getPlaylistCatalogSafe } from "@/lib/youtube-playlist";

export async function ContactScreen({ intent }: { intent?: string }) {
  const selected: IntentId = isIntent(intent) ? intent : "guest";
  const catalog = await getPlaylistCatalogSafe();
  const episodeCount = catalog?.count ?? SITE.episodeCount;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={contactPageJsonLd()} />

      <header className="page-hero contact-hero">
        <p className="kicker">Studio</p>
        <h1>Contact</h1>
        <p className="page-hero-tag">
          Four doors into the <em>same studio</em>
        </p>
        <p className="dek">
          Guest pitch, hosting booking, sponsorship, or press. The note opens in
          your email app, addressed to {SITE.email}.
        </p>
        <SocialLinks />
      </header>

      <Reveal as="section" className="contact-doors" delay={40}>
        <div className="doors">
          {INTENTS.map((item, index) => (
            <Link
              className={`door ${selected === item.id ? "is-active" : ""}`}
              key={item.id}
              href={`/contact?intent=${item.id}`}
              style={{ "--door-i": index } as CSSProperties}
            >
              <span className="door-index">{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.label}</strong>
              <span>{item.help}</span>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="contact-panel" delay={80}>
        <div className="contact-panel-copy">
          <p className="kicker">Write in</p>
          <h2>{INTENTS.find((item) => item.id === selected)?.label ?? "Contact"}</h2>
          <p className="muted">
            Fill the form and we&apos;ll open a ready message to {SITE.email}.
          </p>
        </div>
        <div className="contact-panel-form">
          <ContactForm key={selected} intent={selected} />
        </div>
      </Reveal>

      <Reveal as="section" className="contact-facts" delay={100}>
        <p className="kicker">For bookers</p>
        <h2>What you need on one page</h2>
        <ul className="credits contact-credits">
          <li>
            Host of On Air, {episodeCount.toLocaleString("en-US")} episodes, three a
            week, Nepali and English.
          </li>
          <li>
            More than 800 events hosted, including Miss Nepal, stadium shows, and
            embassy programmes.
          </li>
          <li>Radio Kantipur presenter, 2008–2021. Based in Kathmandu.</li>
          <li>
            Press:{" "}
            <a
              href="https://kathmandupost.com/art-entertainment/2023/09/11/the-man-behind-the-mic"
              rel="noopener noreferrer"
            >
              Kathmandu Post, September 2023
            </a>
            .
          </li>
        </ul>
      </Reveal>
    </>
  );
}
