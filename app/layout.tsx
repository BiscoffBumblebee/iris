import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme";
import QuickExit from "./components/QuickExit";
import HelpLink from "./components/HelpLink";
import JsonLd from "./components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Iris — a private space to notice patterns in a friendship",
    template: "%s · Iris",
  },
  description:
    "Iris gently helps you recognise and name patterns in a friendship, at your own pace. It is private and free, needs no account, and nothing you write leaves your device.",
  applicationName: SITE_NAME,
  // Public by default; the sensitive tool surfaces (/reflect, /account) override
  // this to noindex in their own layouts (ADR-0021 — a privacy control).
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: "Iris — a private space to notice patterns in a friendship",
    description:
      "Recognise and name patterns in a friendship, at your own pace. Private, free, no account — nothing you write leaves your device.",
  },
};

// Site-wide structured data (ADR-0024). Describes only the public app; no PII.
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "A free, private web app that helps someone recognise and name patterns in a non-romantic relationship, at their own pace.",
};

const webSiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <JsonLd data={organizationLd} />
        <JsonLd data={webSiteLd} />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            {/* CssBaseline applies MUI's sensible CSS resets/defaults */}
            <CssBaseline />
            {/* A quiet, persistent route to real help on every screen (ADR-0011).
                Rendered before Quick Exit so keyboard focus order matches the
                left-to-right visual order (Find a helpline is top-left; WCAG 2.4.3). */}
            <HelpLink />
            {/* Quick Exit sits on every screen (CLAUDE.md hard constraint) */}
            <QuickExit />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
