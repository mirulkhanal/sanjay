import { GALLERY, PLATFORMS, SITE, SOCIAL } from "@/lib/content";

const personId = `${SITE.url}/#person`;
const websiteId = `${SITE.url}/#website`;
const orgId = `${SITE.url}/#organization`;
const podcastId = `${SITE.url}/#podcast`;
const YOUTUBE_CHANNEL = "https://www.youtube.com/@becomingsanjay";

export function websiteJsonLd(episodeCount = SITE.episodeCount) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE.url,
        name: SITE.show,
        alternateName: [SITE.brand, SITE.name],
        description: SITE.metaDescription,
        inLanguage: SITE.language,
        publisher: { "@id": orgId },
        about: { "@id": personId },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE.url}/onair?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Vyasa Media Network",
        url: SITE.url,
        logo: `${SITE.url}/icons/ssg-icon-512.png`,
        email: SITE.email,
        sameAs: SOCIAL.map((item) => item.href),
        founder: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE.name,
        alternateName: [SITE.brand, "Sanjay Gupta"],
        description:
          "Nepali podcast host, radio presenter, and master of ceremonies. Host of On Air with Sanjay Silwal Gupta, a bilingual video podcast from Kathmandu.",
        url: SITE.url,
        email: SITE.email,
        image: `${SITE.url}/media/portrait.jpg`,
        jobTitle: "Podcast host and master of ceremonies",
        nationality: "Nepalese",
        homeLocation: {
          "@type": "Place",
          name: `${SITE.city}, ${SITE.country}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE.city,
            addressCountry: "NP",
          },
        },
        worksFor: { "@id": orgId },
        sameAs: SOCIAL.map((item) => item.href),
        knowsAbout: [
          "Podcasting",
          "Radio presenting",
          "Live event hosting",
          "Nepali media",
          "Master of ceremonies",
        ],
      },
      {
        "@type": "PodcastSeries",
        "@id": podcastId,
        name: SITE.show,
        description: SITE.metaDescription,
        url: `${SITE.url}/onair`,
        inLanguage: ["ne", "en"],
        author: { "@id": personId },
        publisher: { "@id": orgId },
        sameAs: [YOUTUBE_CHANNEL, ...PLATFORMS.map((item) => item.href)],
        numberOfEpisodes: episodeCount,
        genre: ["Interview", "Talk"],
      },
    ],
  };
}

export function podcastSeriesJsonLd(episodeCount: number) {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": podcastId,
    name: SITE.show,
    description: SITE.metaDescription,
    url: `${SITE.url}/onair`,
    inLanguage: ["ne", "en"],
    author: { "@id": personId },
    publisher: { "@id": orgId },
    sameAs: [YOUTUBE_CHANNEL, ...PLATFORMS.map((item) => item.href)],
    numberOfEpisodes: episodeCount,
    genre: ["Interview", "Talk"],
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE.url}/about#page`,
    url: `${SITE.url}/about`,
    name: `About ${SITE.name}`,
    description: SITE.metaDescription,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    inLanguage: SITE.language,
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE.url}/contact#page`,
    url: `${SITE.url}/contact`,
    name: `Contact ${SITE.name}`,
    description: `Book ${SITE.name}, pitch a guest for On Air, propose a sponsorship, or reach the studio for press.`,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    mainEntity: {
      "@type": "Person",
      "@id": personId,
      email: SITE.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "bookings",
        email: SITE.email,
        availableLanguage: ["English", "Nepali"],
        areaServed: "NP",
      },
    },
  };
}

export function galleryPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE.url}/gallery#gallery`,
    url: `${SITE.url}/gallery`,
    name: `${SITE.name} Gallery`,
    description:
      "Photographs of Sanjay Silwal Gupta on air, on stage, and in the field.",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    image: GALLERY.slice(0, 8).map((item) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE.url}${item.src}`,
      caption: item.caption,
      name: item.alt,
      representativeOfPage: false,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
