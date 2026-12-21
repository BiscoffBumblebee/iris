import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "../components/JsonLd";
import { SITE_URL } from "@/lib/site";

// /library is a client component (fetches the pattern list), so its metadata +
// structured data live here in a server layout wrapper (ADR-0021/0024).

export const metadata: Metadata = {
  title: "Patterns people notice in a friendship",
  description:
    "A calm library of patterns people sometimes notice in a friendship, grounded in established frameworks. Not a test, not a diagnosis — just things to sit with.",
  alternates: { canonical: "/library" },
  openGraph: {
    url: "/library",
    title: "Patterns people notice in a friendship",
    description:
      "A calm library of patterns, grounded in established frameworks. Not a test, not a diagnosis.",
  },
};

// A CollectionPage describing the library. The individual pattern entries are
// loaded client-side, so per-pattern DefinedTerm schema is deferred to the AEO
// content pass (would need the list server-rendered to stay honest) — ADR-0024.
const collectionLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Patterns people notice in a friendship",
  url: `${SITE_URL}/library`,
  description:
    "A calm library of patterns people sometimes notice in a friendship, each grounded in an established framework.",
  isPartOf: { "@type": "WebSite", name: "Iris", url: SITE_URL },
};

export default function LibraryLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={collectionLd} />
      {children}
    </>
  );
}
