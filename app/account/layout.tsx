import type { Metadata } from "next";
import type { ReactNode } from "react";

// /account is a sensitive tool surface (the optional anonymous account's private
// space). Kept OUT of search — a privacy control, enforced fail-closed in CI
// (ADR-0021/0025). No structured data.

export const metadata: Metadata = {
  title: "Your private space",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
