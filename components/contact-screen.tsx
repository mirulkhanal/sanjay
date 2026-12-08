import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { INTENTS, SITE, isIntent, type IntentId } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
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
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Contact</span>
      </nav>
      <p className="kicker">Studio</p>
      <h1>Contact Sanjay Silwal Gupta</h1>
      <p className="dek">
        Four doors: a guest pitch, a hosting booking, a sponsorship, or press.
        The note opens in your email app, addressed to {SITE.email}.
      </p>
      <div className="doors">
        {INTENTS.map((item) => (
          <Link className="door" key={item.id} href={`/contact?intent=${item.id}`}>
            <strong>{item.label}</strong>
            <span>{item.help}</span>
          </Link>
        ))}
      </div>
      <section className="section">
        <ContactForm key={selected} intent={selected} />
      </section>
      <section className="section">
        <h2>What a booker needs on one page</h2>
        <ul className="credits">
          <li>Host of On Air, {episodeCount.toLocaleString("en-US")} episodes, three a week, Nepali and English.</li>
          <li>More than 800 events hosted, including Miss Nepal, stadium shows, and embassy programmes.</li>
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
      </section>
    </>
  );
}
