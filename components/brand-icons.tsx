type IconProps = { className?: string };

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
  focusable: false as const,
};

export function YoutubeIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.8 15.5v-7l6.3 3.5-6.3 3.5Z"
      />
    </svg>
  );
}

export function SpotifyIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0Zm5.52 17.34a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 1 1-.34-1.46c4.58-1.05 8.5-.6 11.67 1.34a.75.75 0 0 1 .25 1.03Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 1 1-.55-1.8c4.36-1.33 9.76-.68 13.5 1.61a.94.94 0 0 1 .31 1.28Zm.13-3.41C15.48 8.45 8.7 8.22 5.14 9.3a1.13 1.13 0 1 1-.65-2.16c4.07-1.23 11.55-1 16.18 1.57a1.13 1.13 0 0 1-1.55 1.63Z"
      />
    </svg>
  );
}

export function ApplePodcastsIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M12 2a2.6 2.6 0 1 1 0 5.2A2.6 2.6 0 0 1 12 2Zm0 6.4c-2.05 0-3.7 1.4-3.7 3.55v.2c0 1.45.75 2.4 1.7 3.05.25.18.4.45.4.75v5.35c0 .55.45 1 1 1h1.2c.55 0 1-.45 1-1v-5.35c0-.3.15-.57.4-.75.95-.65 1.7-1.6 1.7-3.05v-.2C15.7 9.8 14.05 8.4 12 8.4Z"
      />
      <path
        fill="currentColor"
        d="M8.05 9.55a.9.9 0 0 0-1.25-.1 6.35 6.35 0 0 0 0 9.3.9.9 0 1 0 1.25-1.3 4.55 4.55 0 0 1 0-6.7.9.9 0 0 0 0-1.2Zm9.15-.1a.9.9 0 0 0-1.25 1.3 4.55 4.55 0 0 1 0 6.7.9.9 0 1 0 1.25 1.3 6.35 6.35 0 0 0 0-9.3.9.9 0 0 0 0 0Zm-11.55-2a.9.9 0 0 0-1.3-.05 9.2 9.2 0 0 0 0 13.2.9.9 0 1 0 1.3-1.25 7.4 7.4 0 0 1 0-10.7.9.9 0 0 0 0-1.2Zm13.9-.05a.9.9 0 0 0-1.3 1.25 7.4 7.4 0 0 1 0 10.7.9.9 0 1 0 1.3 1.25 9.2 9.2 0 0 0 0-13.2.9.9 0 0 0 0 0Z"
      />
    </svg>
  );
}

/** Calendar mark used for booking / hosting requests. */
export function BookingIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.2A2.8 2.8 0 0 1 22 6.8v12.4A2.8 2.8 0 0 1 19.2 22H4.8A2.8 2.8 0 0 1 2 19.2V6.8A2.8 2.8 0 0 1 4.8 4H6V3a1 1 0 0 1 1-1Zm12.2 8H4.8v9.2c0 .4.4.8.8.8h14.4c.4 0 .8-.4.8-.8V10ZM7 12.5a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H8a1 1 0 0 1-1-1Zm5.2 0a1 1 0 0 1 1-1H15a1 1 0 1 1 0 2h-1.8a1 1 0 0 1-1-1Zm-5.2 4a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H8a1 1 0 0 1-1-1Zm5.2 0a1 1 0 0 1 1-1H15a1 1 0 1 1 0 2h-1.8a1 1 0 0 1-1-1Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.3.4.6.2 1 .5 1.5 1 .4.4.7.9 1 1.5.2.4.4 1.1.4 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.4 2.3-.2.6-.5 1-1 1.5-.4.4-.9.7-1.5 1-.4.2-1.1.4-2.3.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.3-.4-.6-.2-1-.5-1.5-1-.4-.4-.7-.9-1-1.5-.2-.4-.4-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.9.4-2.3.2-.6.5-1 1-1.5.4-.4.9-.7 1.5-1 .4-.2 1.1-.4 2.3-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.2 0-3.5 0-4.8.1-1.1 0-1.7.2-2.1.4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.4-.3 1-.4 2.1 0 1.3-.1 1.6-.1 4.8s0 3.5.1 4.8c0 1.1.2 1.7.4 2.1.2.5.4.8.7 1.1.3.3.6.5 1.1.7.4.2 1 .3 2.1.4 1.3 0 1.6.1 4.8.1s3.5 0 4.8-.1c1.1 0 1.7-.2 2.1-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.4.3-1 .4-2.1 0-1.3.1-1.6.1-4.8s0-3.5-.1-4.8c0-1.1-.2-1.7-.4-2.1-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.4-.2-1-.3-2.1-.4-1.3 0-1.6-.1-4.8-.1Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm6.3-2.1a1.2 1.2 0 1 1 0 2.3 1.2 1.2 0 0 1 0-2.3Z"
      />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M14.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6H18V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H8.5v3.2h2.8V22h3.2Z"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M18.2 2H21l-6.6 7.5L22 22h-6.2l-4.9-6.4L5.4 22H2.6l7-8L2 2h6.4l4.4 5.8L18.2 2Zm-1.1 18.1h1.7L7 3.8H5.2l11.9 16.3Z"
      />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M19.6 8.3a6.4 6.4 0 0 1-3.8-1.2v7.1a5.9 5.9 0 1 1-5.1-5.8v2.7a3.2 3.2 0 1 0 2.3 3.1V2h2.7a6.4 6.4 0 0 0 3.9 3.7v2.6Z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg className={className} {...iconProps}>
      <path
        fill="currentColor"
        d="M6.3 9.3H2.9V21h3.4V9.3ZM4.6 3C3.4 3 2.5 3.9 2.5 5.1c0 1.1.9 2.1 2.1 2.1s2.1-.9 2.1-2.1C6.7 3.9 5.8 3 4.6 3ZM21 21h-3.4v-6.2c0-1.7-.6-2.8-2.1-2.8-1.1 0-1.8.8-2.1 1.5-.1.3-.1.6-.1.9V21H9.9s.1-10.5 0-11.7h3.4v1.9c.5-.8 1.5-2 3.7-2 2.7 0 4.7 1.8 4.7 5.6V21Z"
      />
    </svg>
  );
}

export const SOCIAL_ICONS = {
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  X: XIcon,
  TikTok: TikTokIcon,
  LinkedIn: LinkedInIcon,
} as const;

export const PLATFORM_ICONS = {
  YouTube: YoutubeIcon,
  Spotify: SpotifyIcon,
  "Apple Podcasts": ApplePodcastsIcon,
} as const;
