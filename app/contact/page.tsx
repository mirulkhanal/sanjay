import type { Metadata } from "next";
import { ContactScreen } from "@/components/contact-screen";
import { REVALIDATE_SECONDS, SITE } from "@/lib/content";

type Props = { searchParams: Promise<{ intent?: string }> };

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = {
  title: "Contact Sanjay Silwal Gupta",
  description: `Book ${SITE.name}, pitch a guest for On Air, propose a sponsorship, or reach the studio for press.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: Props) {
  const { intent } = await searchParams;
  return <ContactScreen intent={intent} />;
}
