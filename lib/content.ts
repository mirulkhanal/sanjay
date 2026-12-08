export const SITE = {
  name: "Sanjay Silwal Gupta",
  show: "On Air with Sanjay Silwal Gupta",
  shortShow: "On Air",
  brand: "Becoming Sanjay",
  url: "https://www.becomingsanjay.com",
  locale: "en_US",
  language: "en",
  email: "sanjaysilwalgupta@gmail.com",
  city: "Kathmandu",
  country: "Nepal",
  twitter: "@becomingsanjay",
  // Last known length of the YouTube full-episodes playlist. The live number is read in lib/youtube-playlist.ts.
  episodeCount: 847,
  episodeCountAsOf: "8 December 2026",
  eventCount: "800+",
  /** Long-form brand copy for on-page use. */
  description:
    "Sanjay uses his platforms to inspire and motivate people to pursue their passion on-stage, off-stage and everywhere in between. He has been proactive in the media since 2008 and has been providing notable expertise to various brands and events of Nepal. Sanjay’s work can be found in a number of outlets such as cinema, radio, television, and other major social media platforms and here on YouTube.",
  /** ~155-char meta description for SERP snippets. */
  metaDescription:
    "Sanjay Silwal Gupta — podcast host of On Air from Kathmandu. Radio, TV, live events, and 800+ hosted shows across Nepal.",
  keywords: [
    "Sanjay Silwal Gupta",
    "On Air with Sanjay",
    "Becoming Sanjay",
    "Nepali podcast",
    "Kathmandu podcast host",
    "Radio Kantipur",
    "Miss Nepal host",
    "MC Nepal",
    "Vyasa Media Network",
  ],
} as const;

export const YOUTUBE_PLAYLIST = {
  id: "PLBxS58zcycosKoJ8LTPaEkEsc0yhNJQyH",
  href: "https://www.youtube.com/playlist?list=PLBxS58zcycosKoJ8LTPaEkEsc0yhNJQyH",
} as const;

/** Shared ISR window for playlist-backed fetches (6 hours). Segment `export const revalidate` must stay a numeric literal. */
export const REVALIDATE_SECONDS = 21600;

export const SOCIAL = [
  { label: "YouTube", href: "https://www.youtube.com/@becomingsanjay" },
  { label: "Instagram", href: "https://www.instagram.com/becomingsanjay/" },
  { label: "Facebook", href: "https://www.facebook.com/sanjaysilwalgupta" },
  { label: "X", href: "https://x.com/becomingsanjay" },
  { label: "TikTok", href: "https://www.tiktok.com/@becomingsanjayonair" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/becomingsanjay/" },
] as const;

export const PLATFORMS = [
  { label: "YouTube", href: "https://www.youtube.com/@becomingsanjay" },
  {
    label: "Spotify",
    href: "https://open.spotify.com/show/3I6yEciyKfapI3Pmladrtj",
  },
  {
    label: "Apple Podcasts",
    href: "https://podcasts.apple.com/us/podcast/on-air-with-sanjay-silwal-gupta/id1567796187",
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/onair", label: "On Air" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export function navLinkActive(href: string, path: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export type GalleryCollection = "portraits" | "on-air" | "stage" | "field";

export const GALLERY_COLLECTIONS: { id: "all" | GalleryCollection; label: string }[] = [
  { id: "all", label: "All" },
  { id: "portraits", label: "Portraits" },
  { id: "on-air", label: "On Air" },
  { id: "stage", label: "Stage" },
  { id: "field", label: "Field" },
];

export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  collection: GalleryCollection;
};

export const GALLERY: GalleryItem[] = [
  {
    src: "/media/portrait.jpg",
    width: 867,
    height: 1280,
    alt: "Sanjay Silwal Gupta seated on a wooden stool in a navy suit, holding a microphone.",
    caption: "Studio portrait, microphone in hand.",
    collection: "portraits",
  },
  {
    src: "/media/seated.jpg",
    width: 1500,
    height: 1875,
    alt: "Black and white studio portrait of Sanjay Silwal Gupta seated in a dark double-breasted suit.",
    caption: "Studio portrait.",
    collection: "portraits",
  },
  {
    src: "/media/recent-a.jpg",
    width: 902,
    height: 908,
    alt: "Sanjay Silwal Gupta in a navy suit balancing a handheld microphone on one finger.",
    caption: "Portrait with a handheld microphone.",
    collection: "portraits",
  },
  {
    src: "/media/stage.jpg",
    width: 1026,
    height: 983,
    alt: "Sanjay Silwal Gupta sitting cross-legged on the On Air studio desk, microphones and headphones around him, the show poster on the wall behind.",
    caption: "The On Air studio desk.",
    collection: "on-air",
  },
  {
    src: "/media/recent-b.jpg",
    width: 911,
    height: 926,
    alt: "Sanjay Silwal Gupta standing on a sidewalk in a black On Air t-shirt and sunglasses, in front of a turquoise brick building.",
    caption: "In an On Air t-shirt.",
    collection: "on-air",
  },
  {
    src: "/media/radio.jpg",
    width: 1072,
    height: 1370,
    alt: "Sanjay Silwal Gupta at a Radio Kantipur microphone, wearing headphones and a Nepal t-shirt.",
    caption: "On the mic at Radio Kantipur.",
    collection: "on-air",
  },
  {
    src: "/media/live-c.jpg",
    width: 1068,
    height: 1068,
    alt: "Sanjay Silwal Gupta hosting The Hidden Treasure Miss Nepal 2015, in a blue bandhgala, microphone in one hand and a cue card in the other.",
    caption: "Hosting The Hidden Treasure Miss Nepal 2015.",
    collection: "stage",
  },
  {
    src: "/media/live-d.jpg",
    width: 791,
    height: 960,
    alt: "Sanjay Silwal Gupta hosting from a lectern at The Himalayan Times BrandFest 2018.",
    caption: "Hosting The Himalayan Times BrandFest 2018.",
    collection: "stage",
  },
  {
    src: "/media/live-a.jpg",
    width: 1440,
    height: 1440,
    alt: "Sanjay Silwal Gupta on a red stage at a Holi gathering, covered in coloured powder, microphone raised, with a large crowd behind him.",
    caption: "Hosting a Holi gathering.",
    collection: "stage",
  },
  {
    src: "/media/live-b.jpg",
    width: 1440,
    height: 1440,
    alt: "Sanjay Silwal Gupta in a black suit standing beside a guest in a dhaka shawl who is holding a star-shaped trophy.",
    caption: "With an award recipient at a formal event.",
    collection: "stage",
  },
  {
    src: "/media/pulsar.jpg",
    width: 1246,
    height: 663,
    alt: "Key art for Bajaj Pulsar Dare Venture, broadcast every Friday at 9 pm on Kantipur Television.",
    caption: "Pulsar Dare Venture key art. Sanjay hosted the series from 2016 to 2019.",
    collection: "field",
  },
  {
    src: "/media/field.jpg",
    width: 1264,
    height: 1300,
    alt: "Sanjay Silwal Gupta in tandem freefall, goggles on, with an instructor harnessed behind him and coastline far below.",
    caption: "Tandem skydive. A Skydive Hawaii mark is visible on the suit.",
    collection: "field",
  },
  {
    src: "/media/harbour.jpg",
    width: 1500,
    height: 1000,
    alt: "Sanjay Silwal Gupta in sunglasses and a dark suit, standing at a railing with the Sydney Harbour Bridge behind him.",
    caption: "Sydney Harbour Bridge.",
    collection: "field",
  },
];

export const INTENTS = [
  {
    id: "guest",
    label: "Be a guest",
    help: "Tell us who you are, what the hour should cover, and why this listener should care.",
  },
  {
    id: "booking",
    label: "Book the host",
    help: "Event name, city, date, audience, and the kind of room: awards, summit, concert, or launch.",
  },
  {
    id: "sponsor",
    label: "Sponsor the show",
    help: "Brand, what you want beside 800-plus conversations, and the month you have in mind.",
  },
  {
    id: "press",
    label: "Press",
    help: "Outlet, deadline, and the question. A profile and photographs live on this site.",
  },
] as const;

export type IntentId = (typeof INTENTS)[number]["id"];

export function isIntent(value: string | undefined): value is IntentId {
  return INTENTS.some((intent) => intent.id === value);
}
