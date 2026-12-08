import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeList } from "@/components/episode-list";
import { JsonLd } from "@/components/json-ld";
import {
  EPISODES,
  PLATFORMS,
  TOPICS,
  formatDate,
  formatDuration,
  getEpisode,
  guestLine,
  relatedEpisodes,
  youtubeHref,
} from "@/lib/content";
import { breadcrumbJsonLd, episodeJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return EPISODES.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) return { title: "Episode" };
  const title = `#${episode.number} ${guestLine(episode.guests)}`;
  return {
    title,
    description: episode.summary,
    alternates: { canonical: `/onair/${episode.slug}` },
    openGraph: {
      type: "article",
      url: `/onair/${episode.slug}`,
      publishedTime: episode.date,
      description: episode.summary,
    },
  };
}

export default async function EpisodePage({ params }: Props) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) notFound();
  const duration = formatDuration(episode.minutes);
  const title = guestLine(episode.guests);
  const related = relatedEpisodes(episode);

  return (
    <>
      <JsonLd data={episodeJsonLd(episode)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "On Air", path: "/onair" },
          { name: `#${episode.number}`, path: `/onair/${episode.slug}` },
        ])}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/onair">On Air</Link>
        <span aria-hidden="true">/</span>
        <span>#{episode.number}</span>
      </nav>
      <p className="ghost" aria-hidden="true">
        {episode.number}
      </p>
      <p className="kicker">On Air · Episode {episode.number}</p>
      <h1>{title}</h1>
      <p className="meta-line">
        {formatDate(episode.date)}
        {duration ? ` · ${duration}` : ""}
        {" · "}
        {episode.topics.map((topic, index) => (
          <span key={topic}>
            {index > 0 ? " · " : null}
            <Link href={`/onair/topic/${topic}`}>{TOPICS[topic].label}</Link>
          </span>
        ))}
      </p>
      <p className="dek">{episode.summary}</p>

      {episode.youtubeId ? (
        <div className="player">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}`}
            title={`On Air with Sanjay Silwal Gupta, episode ${episode.number}, ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        <p>
          <a className="btn primary" href={youtubeHref(episode)} rel="noopener noreferrer">
            Find this episode on YouTube
          </a>
        </p>
      )}

      <ul className="platforms buttons">
        {PLATFORMS.map((item) => (
          <li key={item.href}>
            <a className="btn" href={item.href} rel="noopener noreferrer">
              {item.label}
            </a>
          </li>
        ))}
        {episode.youtubeId ? (
          <li>
            <a className="btn" href={youtubeHref(episode)} rel="noopener noreferrer">
              This episode
            </a>
          </li>
        ) : null}
      </ul>

      {related.length > 0 ? (
        <section className="section">
          <h2>More in {TOPICS[episode.topics[0]].label}</h2>
          <EpisodeList episodes={related} />
        </section>
      ) : null}
    </>
  );
}
