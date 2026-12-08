import type { Metadata } from "next";
import { ContactScreen } from "@/components/contact-screen";

type Props = { searchParams: Promise<{ intent?: string }> };

export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Contact Sanjay Silwal Gupta",
  description:
    "Book Sanjay Silwal Gupta, pitch a guest for On Air, propose a sponsorship, or reach the studio for press.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: Props) {
  const { intent } = await searchParams;
  return <ContactScreen intent={intent} />;
}
