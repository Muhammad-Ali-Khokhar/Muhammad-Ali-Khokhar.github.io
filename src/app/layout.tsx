import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { OG_IMAGE, PROFILE } from "@/content/site";
import { CSP } from "@/lib/security.mjs";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "AI/ML engineer in Lahore building document AI, RAG assistants and AI agents with human approval for clients in Canada, Saudi Arabia and the US.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: { default: `${PROFILE.name} · ${PROFILE.role}`, template: `%s · ${PROFILE.name}` },
  description,
  authors: [{ name: PROFILE.name }],
  openGraph: {
    type: "website",
    title: `${PROFILE.name} · ${PROFILE.role}`,
    description,
    siteName: PROFILE.name,
    locale: "en",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} · ${PROFILE.role}`,
    description,
    images: [OG_IMAGE.url],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

/** JSON-LD: tells search engines who the site is about. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Hosts that cannot send headers (GitHub Pages) still get the policy; nginx sends it too. */}
        {process.env.NODE_ENV === "production" ? (
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        ) : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body className="min-h-dvh">
        <Providers>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-btn px-4 py-2 text-btn-text focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <div id="top" />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
