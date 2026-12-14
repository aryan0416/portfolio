import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { Animations } from "@/components/Animations";
import { Gallery } from "@/components/Gallery";
import { ScrollTone } from "@/components/ScrollTone";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import { site } from "@/content";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = `${site.name} | ML systems and products`;
const description = `${site.role}. ${site.tagline}`;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: site.url,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f1efeb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-tone="paper"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <div className="scroll-progress" aria-hidden="true" />
        <ScrollTone />
        <Animations />
        <SkipLink />
        <SiteHeader />
        <main id="top" className="mx-auto w-full max-w-page flex-1 px-gutter">
          {children}
        </main>
        <SiteFooter />
        <Gallery />
      </body>
    </html>
  );
}
