import type { Metadata } from "next";
import HomePage from "../page";

export const revalidate = 21600;

export const metadata: Metadata = {
  title: {
    absolute: "On Air with Sanjay Silwal Gupta | Podcast host from Kathmandu",
  },
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function HomeSanjayPage() {
  return <HomePage />;
}
