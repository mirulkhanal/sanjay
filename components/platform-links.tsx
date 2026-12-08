import { PLATFORM_ICONS, YoutubeIcon } from "@/components/brand-icons";
import { PLATFORMS, YOUTUBE_PLAYLIST } from "@/lib/content";

type Props = {
  playlist?: boolean;
};

export function PlatformLinks({ playlist = false }: Props) {
  return (
    <ul className="platform-links" aria-label="Listen platforms">
      {PLATFORMS.map((item) => {
        const Icon = PLATFORM_ICONS[item.label as keyof typeof PLATFORM_ICONS];
        const slug = item.label.toLowerCase().replace(/\s+/g, "-");
        return (
          <li key={item.href}>
            <a
              className={`btn platform-btn platform-${slug}`}
              href={item.href}
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
            >
              {Icon ? <Icon className="btn-icon" /> : null}
              <span>{item.label}</span>
            </a>
          </li>
        );
      })}
      {playlist ? (
        <li>
          <a
            className="btn platform-btn"
            href={YOUTUBE_PLAYLIST.href}
            rel="noopener noreferrer"
            aria-label="Full YouTube playlist"
            title="Full playlist"
          >
            <YoutubeIcon className="btn-icon" />
            <span>Full playlist</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
