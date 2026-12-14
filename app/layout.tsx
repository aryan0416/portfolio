import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Instrument_Serif } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import { site } from "@/content";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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

const title = `${site.name} — ML systems & products`;
const description = `${site.role}. ${site.tagline}`;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: site.name }],
  creator: site.name,
  // TODO: add `metadataBase: new URL("https://your-domain")` once the site has its live URL.
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f1efeb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SkipLink />
        <SiteHeader />
        <main id="top" className="mx-auto w-full max-w-column flex-1 px-gutter">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
