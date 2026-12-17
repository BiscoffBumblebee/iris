import type { Metadata } from "next";
import type { ReactNode } from "react";

// /reflect is a sensitive tool surface (the intake / recognition flow). It is
// kept OUT of search and must not be a landing page from a search result — a
// privacy control, enforced fail-closed in CI (ADR-0021/0025). No structured data.

export const metadata: Metadata = {
  title: "Think something through",
  robots: { index: false, follow: false },
};

export default function ReflectLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
