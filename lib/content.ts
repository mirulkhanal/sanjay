export const SITE = {
  name: "Sanjay Silwal Gupta",
  show: "On Air with Sanjay Silwal Gupta",
  shortShow: "On Air",
  url: "https://www.becomingsanjay.com",
  locale: "en_US",
  email: "sanjaysilwalgupta@gmail.com",
  city: "Kathmandu",
  // Last known length of the YouTube full-episodes playlist. The live number is read in lib/youtube-playlist.ts.
  episodeCount: 847,
  episodeCountAsOf: "8 December 2026",
  eventCount: "800+",
  cadence: "Three episodes a week",
  description:
    "Sanjay uses his platforms to inspire and motivate people to pursue their passion on-stage, off-stage and everywhere in between. He has been proactive in the media since 2008 and has been providing notable expertise to various brands and events of Nepal. Sanjay’s work can be found in a number of outlets such as cinema, radio, television, and other major social media platforms and here on YouTube.",
} as const;

export const YOUTUBE_PLAYLIST = {
  id: "PLBxS58zcycosKoJ8LTPaEkEsc0yhNJQyH",
  href: "https://www.youtube.com/playlist?list=PLBxS58zcycosKoJ8LTPaEkEsc0yhNJQyH",
  title: "ON AIR WITH SANJAY - FULL EPISODES",
} as const;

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

export const TOPICS = {
  politics: {
    label: "Politics",
    blurb:
      "Mayors, election officials, and people who run public institutions in Nepal.",
  },
  business: {
    label: "Business",
    blurb: "Founders, operators, and the companies that keep Nepal online and moving.",
  },
  health: {
    label: "Health",
    blurb: "Surgeons, clinicians, and the systems around care in Nepal.",
  },
  culture: {
    label: "Culture",
    blurb: "Actors, musicians, filmmakers, and the people who shape Nepali popular culture.",
  },
  science: {
    label: "Science",
    blurb: "Researchers and builders working on climate, connectivity, and public science.",
  },
  sport: {
    label: "Sport",
    blurb: "The people covering and competing in Nepali sport.",
  },
  society: {
    label: "Public life",
    blurb: "Disasters, institutions, and the work that sits between politics and daily life.",
  },
} as const;

export type Topic = keyof typeof TOPICS;

export type Episode = {
  number: number;
  slug: string;
  guests: string[];
  summary: string;
  date?: string;
  minutes?: number;
  topics: Topic[];
  youtubeId?: string;
};

export const EPISODES: Episode[] = [
  {
    number: 835,
    slug: "835-tonde-gamer-prabin-subedi",
    guests: ["Tonde Gamer (Sarju Giri)", "Prabin Subedi"],
    date: "2026-12-04",
    minutes: 121,
    topics: ["culture"],
    summary:
      "Sarju Giri, the Nepali gaming creator known as Tonde Gamer, sits with Prabin Subedi, host of Jamcast with Prabin. A conversation about live streaming, audience, and making a living in Nepali internet culture.",
  },
  {
    number: 834,
    slug: "834-arpan-thapa",
    guests: ["Arpan Thapa"],
    date: "2026-11-22",
    minutes: 121,
    topics: ["culture"],
    summary:
      "Actor, filmmaker, and screenwriter Arpan Thapa on performance and on French Kiss, scheduled for cinemas on 15 January 2027.",
  },
  {
    number: 833,
    slug: "833-sandhya-kc-aabhushan-kansakar",
    guests: ["Sandhya KC", "Aabhushan Jyoti Kansakar"],
    date: "2026-11-20",
    minutes: 97,
    topics: ["business"],
    summary:
      "Sandhya KC, founder and managing director of House of SALT, with Aabhushan Jyoti Kansakar, founder of Jeevee and president of the Nepalese Young Entrepreneurs' Forum. Building brands and companies in Nepal.",
  },
  {
    number: 832,
    slug: "832-npl-season-3-presenters",
    guests: ["Shreeya Sharma", "Irina Shrestha", "Aishworya Pradhan"],
    date: "2026-11-18",
    minutes: 68,
    topics: ["sport"],
    summary:
      "Three Nepali sports presenters on covering Nepal Premier League Season 3: match days, players, and what it takes to hold a league's attention.",
  },
  {
    number: 831,
    slug: "831-rita-pokharel-shreya-manandhar",
    guests: ["Rita Pokharel", "Shreya Manandhar"],
    date: "2026-11-15",
    minutes: 78,
    topics: ["business"],
    summary:
      "Rita Pokharel, country representative of inDrive Nepal, and Shreya Manandhar, the company's marketing manager, on building a ride platform in Nepal.",
  },
  {
    number: 830,
    slug: "830-keshav-nepal",
    guests: ["Keshav Nepal"],
    date: "2026-11-15",
    minutes: 102,
    topics: ["business"],
    summary:
      "Keshav Nepal, chief executive of WorldLink, Nepal's largest internet service provider, on connectivity, scale, and running the network people depend on.",
  },
  {
    number: 829,
    slug: "829-kathmandu-film-festival",
    guests: ["Aayusha Shrestha", "Ramyata Limbu"],
    date: "2026-11-15",
    minutes: 60,
    topics: ["culture"],
    summary:
      "Aayusha Shrestha, curator and creative director of the Kathmandu Film Festival and founder of AAMO, with Ramyata Limbu, artistic director of the festival and festival director of KIMFF.",
  },
  {
    number: 828,
    slug: "828-durgesh-thapa",
    guests: ["Durgesh Thapa"],
    date: "2026-11-15",
    minutes: 78,
    topics: ["culture"],
    summary:
      "Singer, songwriter, and performer Durgesh Thapa on lok-pop, the road to a crowd, and what the spotlight leaves out.",
  },
  {
    number: 827,
    slug: "827-hemanta-rana",
    guests: ["Hemanta Rana"],
    minutes: 103,
    topics: ["culture"],
    summary:
      "Singer, composer, and filmmaker Hemanta Rana, known for Saili and Laija Re, on living abroad and the cost of chasing a life outside Nepal.",
  },
  {
    number: 826,
    slug: "826-rasuwa-flood-response",
    guests: ["Inspector Sujan Pathak", "Capt. Bimal Sharma Sapkota", "Dr. Biplav Manandhar"],
    minutes: 111,
    topics: ["society", "health"],
    summary:
      "A Nepal Police inspector, a Simrik Air helicopter pilot, and a forensic medicine specialist on the Rasuwa flood response and the work of showing up during a disaster.",
  },
  {
    number: 825,
    slug: "825-nepal-police-history",
    guests: ["Prof. Dr. Ghanshyam Bhattarai", "Buddhi Raj Gurung"],
    minutes: 143,
    topics: ["politics", "society"],
    summary:
      "Historian Prof. Dr. Ghanshyam Bhattarai and retired AIGP Buddhi Raj Gurung trace how Nepal Police was built, and how its job has changed.",
  },
  {
    number: 824,
    slug: "824-himalayan-gold",
    guests: ["Parikshya Limbu", "Karma Shakya", "Dhiraaj Rajbanshi"],
    date: "2026-10-14",
    minutes: 87,
    topics: ["culture"],
    summary:
      "Actors Parikshya Limbu and Karma Shakya with debut director Dhiraaj Rajbanshi on Himalayan Gold, which opened in cinemas on 20 November 2026.",
  },
  {
    number: 740,
    slug: "740-hemu-kafle-bhushan-tuladhar",
    guests: ["Dr. Hemu Kafle", "Bhushan Tuladhar"],
    date: "2026-03-01",
    minutes: 75,
    topics: ["science"],
    summary:
      "Dr. Hemu Kafle of the Center for Water and Atmospheric Research on extreme weather and air pollution, with Bhushan Tuladhar, chair of Teach for Nepal, on cleaner cities.",
  },
  {
    number: 739,
    slug: "739-bhagawan-koirala-rakshya-pandey",
    guests: ["Dr. Bhagawan Koirala", "Dr. Rakshya Pandey"],
    date: "2026-03-01",
    minutes: 81,
    topics: ["health"],
    summary:
      "Cardiothoracic surgeon Dr. Bhagawan Koirala, chairman of the Kathmandu Institute of Child Health, with pulmonologist Dr. Rakshya Pandey.",
  },
  {
    number: 738,
    slug: "738-ram-prasad-bhandari",
    guests: ["Hon. Ram Prasad Bhandari"],
    date: "2026-02-26",
    minutes: 52,
    topics: ["politics"],
    summary:
      "Hon. Ram Prasad Bhandari, then acting election commissioner, on administering Nepal's 2026 elections and the machinery of a public vote.",
  },
  {
    number: 737,
    slug: "737-chiri-babu-maharjan",
    guests: ["Chiri Babu Maharjan"],
    topics: ["politics"],
    youtubeId: "Zp36_9QICTQ",
    summary:
      "Chiri Babu Maharjan, mayor of Lalitpur since 2017 and a three-term ward chair before that, on running a city inside the Kathmandu valley.",
  },
  {
    number: 735,
    slug: "735-shradha-shrestha",
    guests: ["Hon. Shradha Shrestha"],
    topics: ["politics"],
    youtubeId: "aTw5RegEsl8",
    summary:
      "Hon. Shradha Shrestha on public office, constituency work, and the distance between a promise and a budget.",
  },
  {
    number: 733,
    slug: "733-miss-nepal-2025",
    guests: ["Sony Ghale", "Urusha Bhandari", "Deepshikha Nepal"],
    date: "2026-02-03",
    minutes: 93,
    topics: ["culture"],
    summary:
      "Miss Nepal Earth 2025 Sony Ghale, Miss Nepal International 2025 Urusha Bhandari, and Miss Nepal Cosmo 2025 Deepshikha Nepal on advocacy, identity, and representing Nepal.",
  },
  {
    number: 728,
    slug: "728-binod-chaudhary",
    guests: ["Binod Chaudhary"],
    topics: ["business"],
    youtubeId: "oDsmBnGuP6w",
    summary:
      "Binod Chaudhary, chairman of the Chaudhary Group, on building a Nepali business that operates far beyond Nepal.",
  },
  {
    number: 662,
    slug: "662-raveena-desraj-shrestha",
    guests: ["Raveena Desraj Shrestha"],
    topics: ["culture"],
    youtubeId: "J3DtZejCueQ",
    summary:
      "Raveena Desraj Shrestha on work, public attention, and making a life in Nepali media.",
  },
  {
    number: 526,
    slug: "526-nawazuddin-siddiqui",
    guests: ["Nawazuddin Siddiqui"],
    topics: ["culture"],
    youtubeId: "l4qaYorQWV0",
    summary:
      "Indian actor Nawazuddin Siddiqui on craft, fame, and the long road into serious roles.",
  },
  {
    number: 120,
    slug: "120-mahabir-pun",
    guests: ["Mahabir Pun"],
    topics: ["science"],
    youtubeId: "jB1-tRgVNHo",
    summary:
      "Mahabir Pun on rural wireless, invention, and what it took to connect villages the market had skipped.",
  },
  {
    number: 114,
    slug: "114-balen-shah",
    guests: ["Balen Shah"],
    topics: ["politics"],
    youtubeId: "UQBWAuoppkw",
    summary:
      "Balen Shah, mayor of Kathmandu Metropolitan City, in a long early On Air conversation about the city and the job.",
  },
  {
    number: 66,
    slug: "066-madan-krishna-hari-bansha",
    guests: ["Madan Krishna Shrestha", "Hari Bansha Acharya"],
    topics: ["culture"],
    youtubeId: "BS9szvWXJLE",
    summary:
      "Madan Krishna Shrestha and Hari Bansha Acharya, the MaHa duo, on comedy, partnership, and decades of Nepali popular culture.",
  },
];

export const TIMELINE = [
  {
    years: "2005–2008",
    title: "Call centre",
    text: "Sold websites over the phone on a night shift, before any of the broadcast work.",
  },
  {
    years: "2008–2021",
    title: "Radio Kantipur",
    text: "Programme presenter on Nepal's largest radio network. Call-in shows, formal interviews, and the years that trained the voice.",
  },
  {
    years: "2010–2013",
    title: "NTV, Play It On",
    text: "Television presenter on Nepal Television.",
  },
  {
    years: "2015",
    title: "Safar",
    text: "Actor. One of two screen credits.",
  },
  {
    years: "2016–2019",
    title: "Pulsar Dare Venture",
    text: "Host of the Bajaj Pulsar adventure series on Kantipur Television, including the Ladakh season.",
  },
  {
    years: "2017",
    title: "Happy Days",
    text: "Actor. Second screen credit.",
  },
  {
    years: "2020–present",
    title: "Vyasa Media Network",
    text: "Founder of the company that produces On Air.",
  },
  {
    years: "2021–present",
    title: "On Air with Sanjay",
    text: "Bilingual video podcast. Three episodes a week, on YouTube, Spotify, and Apple Podcasts.",
  },
] as const;

export const HOSTING_CREDITS = [
  "Miss Nepal, multiple seasons, including The Hidden Treasure Miss Nepal 2015",
  "Everest Premier League",
  "Radio Kantipur National Music Awards",
  "The Himalayan Times BrandFest 2018",
  "Samsung Forum",
  "UNICEF Net for Good",
  "US Embassy Cultural Mela",
  "Ncell corporate summits",
  "Nepal Tourism Board, Visit Nepal 2020",
  "Brand launches for Ford, Kingfisher, TVS, Mountain Dew, and Jawa Motorcycles",
] as const;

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

export function guestLine(guests: string[]) {
  if (guests.length <= 1) return guests[0] ?? "";
  if (guests.length === 2) return `${guests[0]} and ${guests[1]}`;
  return `${guests.slice(0, -1).join(", ")}, and ${guests[guests.length - 1]}`;
}

export function formatDate(iso?: string) {
  if (!iso) return "Archive";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function formatDuration(minutes?: number) {
  if (!minutes) return null;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (!hours) return `${mins}m`;
  return `${hours}h ${mins.toString().padStart(2, "0")}m`;
}

export function isoDuration(minutes?: number) {
  if (!minutes) return undefined;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `PT${hours}H${mins}M`;
}

export function getEpisode(slug: string) {
  return EPISODES.find((episode) => episode.slug === slug);
}

export function youtubeHref(episode: Episode) {
  if (episode.youtubeId) return `https://www.youtube.com/watch?v=${episode.youtubeId}`;
  const query = `On Air with Sanjay ${episode.number} ${episode.guests[0]}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function relatedEpisodes(episode: Episode, count = 3) {
  return EPISODES.filter(
    (item) =>
      item.slug !== episode.slug && item.topics.some((topic) => episode.topics.includes(topic)),
  ).slice(0, count);
}

export function filterEpisodes(query: string, topic?: string) {
  const needle = query.trim().toLowerCase();
  return EPISODES.filter((episode) => {
    const topicOk = !topic || episode.topics.includes(topic as Topic);
    if (!topicOk) return false;
    if (!needle) return true;
    const haystack = [
      String(episode.number),
      episode.guests.join(" "),
      episode.summary,
      ...episode.topics,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export function isTopic(value: string): value is Topic {
  return value in TOPICS;
}

export function isIntent(value: string | undefined): value is IntentId {
  return INTENTS.some((intent) => intent.id === value);
}
