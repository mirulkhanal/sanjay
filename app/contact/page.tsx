import type { Metadata } from "next";
import { ContactScreen } from "@/components/contact-screen";
import { SITE } from "@/lib/content";

type Props = { searchParams: Promise<{ intent?: string }> };

/** Must be a literal — Next.js cannot statically analyze imported revalidate values. */
export const revalidate = 21600;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { intent } = await searchParams;
  const description = `Book ${SITE.name}, pitch a guest for On Air, propose a sponsorship, or reach the studio for press.`;
  return {
    title: "Contact Sanjay Silwal Gupta",
    description,
    alternates: { canonical: "/contact" },
    robots: intent ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: `Contact ${SITE.name}`,
      description,
      url: `${SITE.url}/contact`,
    },
  };
}

export default async function ContactPage({ searchParams }: Props) {
  const { intent } = await searchParams;
  return <ContactScreen intent={intent} />;
}
