import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ApplePodcastsIcon,
  BookingIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  SpotifyIcon,
  TikTokIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/brand-icons";
import { EpisodeList } from "@/components/episode-list";
import { Reveal } from "@/components/reveal";
import { MostWatched, YoutubeVideoList } from "@/components/youtube-videos";
import { EPISODES, PLATFORMS, SITE, SOCIAL, YOUTUBE_PLAYLIST, guestLine } from "@/lib/content";
import {
  getPlaylistCatalogSafe,
  mostWatched,
  thumbnailUrl,
  watchUrl,
} from "@/lib/youtube-playlist";

export const revalidate = 21600;

const LANDMARKS = [
  "114-balen-shah",
  "728-binod-chaudhary",
  "526-nawazuddin-siddiqui",
  "120-mahabir-pun",
  "066-madan-krishna-hari-bansha",
  "733-miss-nepal-2025",
];

const HERO_SOCIAL_ICONS = {
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  X: XIcon,
  TikTok: TikTokIcon,
  LinkedIn: LinkedInIcon,
} as const;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      absolute: "On Air with Sanjay Silwal Gupta | Podcast host from Kathmandu",
    },
    description: SITE.description,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const catalog = await getPlaylistCatalogSafe();
  const count = catalog?.count ?? SITE.episodeCount;
  const newest = catalog?.videos[0];
  const latestEpisode = EPISODES[0];
  const landmarks = LANDMARKS.map((slug) => EPISODES.find((episode) => episode.slug === slug)).filter(
    (episode) => episode !== undefined,
  );

  return (
    <>
      <section className="face-hero" aria-label="Introduction">
        <div className="face-hero-photo hero-rise hero-rise-late">
          <Image
            src="/media/portrait.jpg"
            alt="Sanjay Silwal Gupta in a navy suit, holding a microphone"
            width={867}
            height={1280}
            priority
            sizes="(min-width: 1000px) 55vw, 100vw"
          />
        </div>

        <div className="face-hero-content hero-rise">
          <div className="face-hero-top">
            <p className="kicker">On Air · Kathmandu</p>
            <h1 className="face-hero-name">
              <span>Sanjay</span>
              <span>Silwal</span>
              <span>Gupta</span>
            </h1>
          </div>

          <div className="face-hero-bottom">
            <p className="face-hero-tag">
              On-stage, <em>off-stage</em>, and everywhere in between
            </p>
            <p className="face-hero-dek">
              Sanjay uses his platforms to inspire and motivate people to pursue their
              passion. Host of On Air with Sanjay Silwal Gupta.
            </p>
            <div className="actions">
              {newest ? (
                <a className="btn primary" href={watchUrl(newest.id)} rel="noopener noreferrer">
                  <YoutubeIcon className="btn-icon" />
                  Watch latest
                </a>
              ) : (
                <Link className="btn primary" href={`/onair/${latestEpisode.slug}`}>
                  <YoutubeIcon className="btn-icon" />
                  Watch latest
                </Link>
              )}
              <a className="btn spotify" href={PLATFORMS[1].href} rel="noopener noreferrer">
                <SpotifyIcon className="btn-icon" />
                Listen on Spotify
              </a>
              <a className="btn apple" href={PLATFORMS[2].href} rel="noopener noreferrer">
                <ApplePodcastsIcon className="btn-icon" />
                Listen on Apple
              </a>
              <Link className="btn" href="/contact?intent=booking">
                <BookingIcon className="btn-icon" />
                Book Sanjay
              </Link>
            </div>
          </div>
        </div>

        <ul className="hero-socials" aria-label="Social links">
          {SOCIAL.map((item) => {
            const Icon = HERO_SOCIAL_ICONS[item.label];
            return (
              <li key={item.href}>
                <a href={item.href} rel="noopener noreferrer" aria-label={item.label}>
                  <Icon className="hero-social-icon" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <Reveal as="ul" className="stats" delay={80}>
        <li>
          <strong>{count.toLocaleString("en-US")}</strong>
          <span>{catalog ? "episodes on YouTube" : "episodes"}</span>
        </li>
        <li>
          <strong>{SITE.eventCount}</strong>
          <span>events hosted</span>
        </li>
        <li>
          <strong>3</strong>
          <span>episodes a week</span>
        </li>
        <li>
          <strong>2021</strong>
          <span>on air since</span>
        </li>
      </Reveal>

      <Reveal as="section" className="section latest">
        <div className="latest-copy">
          <p className="kicker">
            Latest
            {newest?.episodeNumber
              ? ` · #${newest.episodeNumber}`
              : !newest
                ? ` · #${latestEpisode.number}`
                : ""}
          </p>
          <h2>{newest ? newest.title : guestLine(latestEpisode.guests)}</h2>
          <p>
            {newest
              ? [newest.viewsText, newest.publishedLabel, newest.duration].filter(Boolean).join(" · ")
              : latestEpisode.summary}
          </p>
          <p>
            {newest ? (
              <a href={watchUrl(newest.id)} rel="noopener noreferrer">
                Watch on YouTube
              </a>
            ) : (
              <Link href={`/onair/${latestEpisode.slug}`}>Open the episode page</Link>
            )}
          </p>
        </div>
        {newest ? (
          <a className="latest-media media-zoom" href={watchUrl(newest.id)} rel="noopener noreferrer">
            <Image
              src={thumbnailUrl(newest.id, "hq")}
              alt={`Thumbnail for ${newest.title}`}
              width={480}
              height={360}
              sizes="(min-width: 1000px) 36vw, 100vw"
            />
          </a>
        ) : (
          <div className="media-zoom">
            <Image
              src="/media/stage.jpg"
              alt="Sanjay Silwal Gupta on the On Air studio desk, microphones around him."
              width={1026}
              height={983}
              sizes="(min-width: 1000px) 36vw, 100vw"
            />
          </div>
        )}
      </Reveal>

      {catalog ? (
        <>
          <Reveal as="section" className="section" delay={40}>
            <div className="section-head">
              <h2>Latest episodes</h2>
              <Link href="/onair">Full playlist</Link>
            </div>
            <YoutubeVideoList videos={catalog.videos.slice(0, 8)} />
          </Reveal>

          <Reveal as="section" className="section" delay={80}>
            <div className="section-head">
              <h2>Most watched</h2>
              <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
                YouTube playlist
              </a>
            </div>
            <p className="muted">The most-viewed videos in the full-episodes playlist.</p>
            <MostWatched videos={mostWatched(catalog.videos, 6)} />
          </Reveal>
        </>
      ) : (
        <Reveal as="section" className="section">
          <div className="section-head">
            <h2>Recent episodes</h2>
            <Link href="/onair">Full archive</Link>
          </div>
          <EpisodeList episodes={EPISODES.slice(0, 6)} />
        </Reveal>
      )}

      <Reveal as="section" className="host-band" aria-label="About the host">
        <div className="host-band-media">
          <Image
            src="/media/stage.jpg"
            alt="Sanjay Silwal Gupta on the On Air studio desk with microphones and the On Air mark behind him."
            width={1026}
            height={983}
            sizes="(min-width: 900px) 56vw, 100vw"
          />
        </div>
        <div className="host-band-copy">
          <p className="kicker">The host</p>
          <h2>{SITE.name}</h2>
          <p className="host-band-tag">
            On-stage, <em>off-stage</em>, and everywhere in between
          </p>
          <p className="host-band-dek">{SITE.description}</p>
          <div className="host-band-stats" aria-label="Host highlights">
            <div>
              <strong>{count.toLocaleString("en-US")}</strong>
              <span>episodes</span>
            </div>
            <div>
              <strong>{SITE.eventCount}</strong>
              <span>events</span>
            </div>
            <div>
              <strong>2008</strong>
              <span>in media since</span>
            </div>
          </div>
          <div className="actions host-band-actions">
            <Link className="btn primary" href="/about">
              Read the full record
            </Link>
            <Link className="btn" href="/contact?intent=booking">
              Book Sanjay
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section" delay={60}>
        <div className="section-head">
          <h2>Guests people search for</h2>
          <Link href="/onair">All episodes</Link>
        </div>
        <div className="cards">
          {landmarks.map((episode) => (
            <Link className="card" key={episode.slug} href={`/onair/${episode.slug}`}>
              <span className="num">#{episode.number}</span>
              <strong>{guestLine(episode.guests)}</strong>
              <span className="meta-line">{episode.summary}</span>
            </Link>
          ))}
        </div>
      </Reveal>
    </>
  );
}
