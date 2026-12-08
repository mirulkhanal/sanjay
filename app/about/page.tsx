import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SITE } from "@/lib/content";
import { aboutPageJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Sanjay Silwal Gupta",
  description:
    "About Sanjay Silwal Gupta — Radio Kantipur presenter, Miss Nepal host, Pulsar Dare Venture, and host of On Air from Kathmandu.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${SITE.name}`,
    description:
      "Nearly two decades across radio, television, cinema, live events, and On Air with Sanjay.",
    url: `${SITE.url}/about`,
  },
};

const MEDIA_WORK = [
  { years: "2008–2021", line: "Program Presenter at Radio Kantipur" },
  { years: "2010–2013", line: "Program Presenter at NTV’s Play It On" },
  { years: "2015–2017", line: "Actor in Safar (2015) and Happy Days (2017)" },
  { years: "2016–2019", line: "Host of Pulsar Dare Venture" },
  { years: "2021–present", line: "Host of On Air with Sanjay, a bilingual video podcast" },
] as const;

const STAGE_SHOTS = [
  {
    src: "/media/live-c.jpg",
    alt: "Sanjay Silwal Gupta hosting Miss Nepal.",
    width: 1068,
    height: 1068,
  },
  {
    src: "/media/live-d.jpg",
    alt: "Sanjay Silwal Gupta hosting on stage at BrandFest.",
    width: 791,
    height: 960,
  },
  {
    src: "/media/live-a.jpg",
    alt: "Sanjay Silwal Gupta on stage during a Holi programme.",
    width: 1440,
    height: 1440,
  },
  {
    src: "/media/live-b.jpg",
    alt: "Sanjay Silwal Gupta presenting an award on stage.",
    width: 1440,
    height: 1440,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd data={aboutPageJsonLd()} />

      <section className="about-hero" aria-label="Introduction">
        <div className="about-hero-media">
          <Image
            src="/media/seated.jpg"
            alt="Sanjay Silwal Gupta seated in a suit, smiling toward the camera."
            width={1500}
            height={1875}
            priority
            sizes="(min-width: 900px) 48vw, 100vw"
          />
        </div>
        <div className="about-hero-copy">
          <p className="kicker">Nearly two decades in media</p>
          <h1>About</h1>
          <p>
            Sanjay Gupta, also known as Sanjay Silwal Gupta, began his career in
            the media at a very young age. Over nearly two decades, his work has
            spanned radio, television, cinema, live events, and digital media,
            establishing him as one of the most recognized voices and faces in
            the entertainment industry.
          </p>
          <p>
            His flagship venture, On Air with Sanjay, is a bilingual video podcast
            that has released over 750 episodes. It features unscripted
            conversations with leading figures from public life, including prime
            ministers, record-holders, actors, startup founders, athletes,
            activists, and many more.
          </p>
          <div className="actions about-hero-actions">
            <Link className="btn primary" href="/contact?intent=booking">
              Book the host
            </Link>
            <Link className="btn" href="/onair">
              Browse On Air
            </Link>
          </div>
        </div>
      </section>

      <Reveal as="section" className="about-record">
        <div className="about-record-head">
          <p className="kicker">The record</p>
          <h2>His media work includes</h2>
        </div>
        <ol className="about-record-list">
          {MEDIA_WORK.map((item, index) => (
            <li key={item.line}>
              <span className="about-record-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{item.line}</strong>
                <span>{item.years}</span>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="about-panel" delay={40}>
        <div className="about-panel-copy" id="radio">
          <p className="kicker">Broadcast</p>
          <h2>Radio &amp; TV presenter</h2>
          <p>
            Sanjay’s media work includes: Programme Presenter at Radio Kantipur
            (2008 – 2013), Programme Presenter at NTV’s Play It On (2010 – 2013),
            Host of Pulsar Dare Venture (2016 – Present) Host of Miss Nepal
            (Multiple Seasons).
          </p>
        </div>
        <div className="about-panel-media">
          <Image
            src="/media/radio.jpg"
            alt="Sanjay Silwal Gupta at a Radio Kantipur microphone, wearing headphones."
            width={1072}
            height={1370}
            sizes="(min-width: 900px) 42vw, 100vw"
          />
        </div>
      </Reveal>

      <Reveal as="section" className="about-stage-band" delay={60}>
        <div className="about-stage-copy" id="stage">
          <p className="kicker">Live</p>
          <h2>Master of ceremonies</h2>
          <p>
            Sanjay has hosted more than 800 events, spanning award nights, embassy
            functions, stadium programs, corporate summits, concerts, and product
            launches, both in Nepal and abroad.
          </p>
          <p>
            His hosting credits include Miss Nepal (multiple seasons), the Everest
            Premier League, the Radio Kantipur National Music Awards, Samsung Forum,
            UNICEF&apos;s Net for Good, the US Embassy Cultural Mela, Ncell corporate
            summits, and the Nepal Tourism Board&apos;s Visit Nepal 2020 campaign.
          </p>
          <p>
            He has also anchored brand launches for Ford, Kingfisher, TVS, Mountain
            Dew, and Jawa Motorcycles, alongside numerous concerts, galas, and
            national ceremonies.
          </p>
        </div>
        <div className="about-stage-strip" aria-label="Stage photographs">
          {STAGE_SHOTS.map((shot) => (
            <figure key={shot.src} className="about-stage-shot">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 900px) 24vw, 70vw"
              />
            </figure>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="about-feature" delay={40}>
        <div className="about-feature-media" id="pulsar">
          <Image
            src="/media/pulsar.jpg"
            alt="Pulsar Dare Venture key art."
            width={1246}
            height={663}
            sizes="100vw"
          />
        </div>
        <div className="about-feature-copy">
          <p className="kicker">Adventure TV</p>
          <h2>Pulsar Dare Venture</h2>
        </div>
      </Reveal>

      <Reveal as="section" className="about-cinema" delay={50}>
        <div className="about-cinema-copy" id="cinema">
          <p className="kicker">Screen</p>
          <h2>Cinema</h2>
          <p>
            Sanjay&apos;s journey in the world of movies has been nothing short of
            extraordinary. From his humble beginnings as an actor, he has risen to
            become one of the most acclaimed filmmakers of our time. With each film,
            Sanjay&apos;s storytelling prowess and unique vision continue to captivate
            audiences worldwide, solidifying his status as a true visionary in the
            industry.
          </p>
        </div>
        <div className="about-cinema-media" aria-hidden="true">
          <Image
            src="/media/recent-a.jpg"
            alt=""
            width={902}
            height={908}
            sizes="(min-width: 900px) 22vw, 40vw"
          />
          <Image
            src="/media/recent-b.jpg"
            alt=""
            width={911}
            height={926}
            sizes="(min-width: 900px) 22vw, 40vw"
          />
        </div>
      </Reveal>

      <Reveal as="section" className="about-podcast" delay={40}>
        <div className="about-podcast-media" id="podcast">
          <Image
            src="/media/stage.jpg"
            alt="Sanjay Silwal Gupta on the On Air studio desk, microphones around him."
            width={1026}
            height={983}
            sizes="(min-width: 900px) 52vw, 100vw"
          />
        </div>
        <div className="about-podcast-copy">
          <p className="kicker">{SITE.shortShow}</p>
          <h2>Podcast</h2>
          <p>
            On Air with Sanjay Silwal Gupta is the official multi-language
            audio-video podcast that features in-depth, unscripted conversations
            with prominent figures from around the world.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/onair">
              Browse the episode archive
            </Link>
            <Link className="btn" href="/contact">
              Contact
            </Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}
