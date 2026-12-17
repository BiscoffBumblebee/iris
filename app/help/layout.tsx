import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "../components/JsonLd";
import { SITE_URL } from "@/lib/site";

// /help is a client component (reads the signed-in region preference), so its
// metadata + structured data live here in a server layout wrapper (ADR-0021/0024).

export const metadata: Metadata = {
  title: "Find someone to talk to",
  description:
    "Confidential helplines and real-world support, including lines that can talk about friendships, not only romantic relationships. Looking costs nothing and tells no one.",
  alternates: { canonical: "/help" },
  openGraph: {
    url: "/help",
    title: "Find someone to talk to",
    description:
      "Confidential helplines and real-world support for friendships, not only romantic relationships.",
  },
};

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Find someone to talk to",
  url: `${SITE_URL}/help`,
  description:
    "Confidential helplines and real-world support, including lines that can talk about friendships.",
  isPartOf: { "@type": "WebSite", name: "Iris", url: SITE_URL },
};

// FAQPage (ADR-0024). Every answer is also visible on the /help page (AEO + the
// ADR-0025 "schema matches content" rule). The emergency answer mirrors the page's
// signed-out fallback line, which is always server-rendered.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where can I find help for a difficult friendship?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A free directory can show you confidential helplines for your own country — including lines that can talk about friendships, not only romantic relationships.",
      },
    },
    {
      "@type": "Question",
      name: "Can a helpline talk about a friendship, not a romantic relationship?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The directory includes lines that can talk about friendships, not only romantic relationships.",
      },
    },
    {
      "@type": "Question",
      name: "Will anyone know I looked at this?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Looking at these costs you nothing and tells no one. Iris keeps what you write on your device — opening a helpline link shares nothing about you.",
      },
    },
    {
      "@type": "Question",
      name: "What should I do in an emergency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Call your local emergency number — 112 in the EU, 999 in the UK & Ireland, 911 in the US & Canada, 000 in Australia.",
      },
    },
  ],
};

export default function HelpLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={webPageLd} />
      <JsonLd data={faqLd} />
      {children}
    </>
  );
}
