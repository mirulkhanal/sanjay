import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeList } from "@/components/episode-list";
import { JsonLd } from "@/components/json-ld";
import { TOPICS, filterEpisodes, isTopic, type Topic } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return Object.keys(TOPICS).map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  if (!isTopic(topic)) return { title: "Topic" };
  const item = TOPICS[topic];
  return {
    title: `${item.label} episodes`,
    description: `${item.blurb} From On Air with Sanjay Silwal Gupta.`,
    alternates: { canonical: `/onair/topic/${topic}` },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  if (!isTopic(topic)) notFound();
  const item = TOPICS[topic as Topic];
  const episodes = filterEpisodes("", topic);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "On Air", path: "/onair" },
          { name: item.label, path: `/onair/topic/${topic}` },
        ])}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/onair">On Air</Link>
        <span aria-hidden="true">/</span>
        <span>{item.label}</span>
      </nav>
      <p className="kicker">Topic</p>
      <h1>{item.label} on On Air</h1>
      <p className="dek">{item.blurb}</p>
      <ul className="filters">
        <li>
          <Link href="/onair">All</Link>
        </li>
        {Object.entries(TOPICS).map(([id, topicItem]) => (
          <li key={id}>
            <Link href={`/onair/topic/${id}`} aria-current={id === topic ? "page" : undefined}>
              {topicItem.label}
            </Link>
          </li>
        ))}
      </ul>
      <EpisodeList episodes={episodes} />
    </>
  );
}
