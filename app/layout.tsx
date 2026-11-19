import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme";
import QuickExit from "./components/QuickExit";
import HelpLink from "./components/HelpLink";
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
  title: "Iris",
  description: "A private space to recognise and name patterns in a friendship.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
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
