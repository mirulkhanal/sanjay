import { PLATFORMS, SITE, SOCIAL } from "@/lib/content";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.show,
        description: SITE.description,
        inLanguage: ["en", "ne"],
        publisher: { "@id": `${SITE.url}/#person` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE.url}/onair?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: SITE.name,
        alternateName: "Becoming Sanjay",
        description:
          "Nepali podcast host, radio presenter, and master of ceremonies. Host of On Air with Sanjay Silwal Gupta, a bilingual video podcast from Kathmandu.",
        url: SITE.url,
        email: SITE.email,
        jobTitle: "Podcast host and master of ceremonies",
        homeLocation: {
          "@type": "Place",
          name: "Kathmandu, Nepal",
        },
        worksFor: {
          "@type": "Organization",
          name: "Vyasa Media Network",
        },
        sameAs: SOCIAL.map((item) => item.href),
        knowsAbout: ["Podcasting", "Radio", "Live hosting", "Nepali media"],
      },
    ],
  };
}

export function podcastSeriesJsonLd(episodeCount: number) {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: SITE.show,
    description: SITE.description,
    url: `${SITE.url}/onair`,
    inLanguage: ["ne", "en"],
    author: { "@id": `${SITE.url}/#person` },
    sameAs: PLATFORMS.map((item) => item.href),
    numberOfEpisodes: episodeCount,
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
      item: `${SITE.url}${item.path}`,
    })),
  };
}
