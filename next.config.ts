import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/home-sanjay", destination: "/", permanent: true },
      { source: "/contact-1-1", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
