import { thumbnailUrl, watchUrl, type PlaylistVideo } from "@/lib/youtube-playlist";

function meta(video: PlaylistVideo) {
  return [video.viewsText, video.duration, video.publishedLabel].filter(Boolean).join(" · ");
}

export function YoutubeVideoList({ videos }: { videos: PlaylistVideo[] }) {
  if (videos.length === 0) {
    return <p className="note">No video in this playlist matches that search.</p>;
  }

  return (
    <ol className="rows">
      {videos.map((video) => (
        <li key={video.id}>
          <a className="row video" href={watchUrl(video.id)} rel="noopener noreferrer">
            <img
              src={thumbnailUrl(video.id)}
              alt=""
              width={320}
              height={180}
              loading="lazy"
              decoding="async"
            />
            <span>
              <strong>{video.title}</strong>
              <small>{meta(video)}</small>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function MostWatched({ videos }: { videos: PlaylistVideo[] }) {
  return (
    <div className="watch-grid">
      {videos.map((video) => (
        <a className="watch" key={video.id} href={watchUrl(video.id)} rel="noopener noreferrer">
          <img
            src={thumbnailUrl(video.id, "hq")}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
          />
          <strong>{video.title}</strong>
          <span>{[video.viewsText, video.duration].filter(Boolean).join(" · ")}</span>
        </a>
      ))}
    </div>
  );
}
