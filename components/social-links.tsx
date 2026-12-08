import { SOCIAL_ICONS } from "@/components/brand-icons";
import { SOCIAL } from "@/lib/content";

type Props = {
  className?: string;
  compact?: boolean;
};

export function SocialLinks({ className = "", compact = false }: Props) {
  return (
    <ul
      className={`icon-socials ${compact ? "is-compact" : ""} ${className}`.trim()}
      aria-label="Social links"
    >
      {SOCIAL.map((item) => {
        const Icon = SOCIAL_ICONS[item.label];
        return (
          <li key={item.href}>
            <a
              href={item.href}
              rel="noopener noreferrer"
              aria-label={item.label}
              data-network={item.label}
            >
              <Icon className="icon-social" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
