import Link from "next/link";
import {
  TOPICS,
  formatDate,
  formatDuration,
  guestLine,
  type Episode,
} from "@/lib/content";

export function EpisodeList({ episodes }: { episodes: Episode[] }) {
  if (episodes.length === 0) {
    return (
      <p className="note">
        No episode matches that search.{" "}
        <Link href="/onair">Clear it and browse the archive.</Link>
      </p>
    );
  }

  return (
    <ol className="rows">
      {episodes.map((episode) => {
        const duration = formatDuration(episode.minutes);
        return (
          <li key={episode.slug}>
            <Link className="row" href={`/onair/${episode.slug}`}>
              <span className="num">{episode.number}</span>
              <span>
                <strong>{guestLine(episode.guests)}</strong>
                <small>
                  {episode.topics.map((topic) => TOPICS[topic].label).join(" · ")}
                  {" · "}
                  {formatDate(episode.date)}
                  {duration ? ` · ${duration}` : ""}
                </small>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
