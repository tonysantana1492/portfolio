import "server-only";

import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import "@/styles/editorial.css";

import type React from "react";

import { SITE_INFO } from "@/config/site.config";
import { PROFILE } from "@/content/profile";
import { fontMono, fontSans } from "@/lib/fonts";
import { Providers } from "@/providers/providers";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_INFO.url}/#person`,
      name: SITE_INFO.name,
      url: SITE_INFO.url,
      jobTitle: PROFILE.jobTitle,
      image: `${SITE_INFO.url}${PROFILE.avatar}`,
      sameAs: (PROFILE.sections.socialLinks?.items || []).map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_INFO.url}/#website`,
      url: SITE_INFO.url,
      name: SITE_INFO.name,
      publisher: { "@id": `${SITE_INFO.url}/#person` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_INFO.url}/blog?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_INFO.url}/#homepage`,
      url: SITE_INFO.url,
      name: SITE_INFO.name,
      isPartOf: { "@id": `${SITE_INFO.url}/#website` },
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    template: `%s | ${SITE_INFO.name}`,
    default: `${PROFILE.jobTitle} | ${PROFILE.displayName}`,
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  authors: [
    {
      name: PROFILE.displayName,
      url: SITE_INFO.url,
    },
  ],
  creator: PROFILE.displayName,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_INFO.name,
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    siteName: SITE_INFO.name,
    url: "/",
    type: "profile",
    firstName: PROFILE.firstName,
    lastName: PROFILE.lastName,
    username: PROFILE.username,
    gender: PROFILE.gender,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 400,
        height: 400,
        alt: SITE_INFO.name,
      },
    ],
    locale: "en_US",
    title: `${PROFILE.displayName} | ${PROFILE.jobTitle}`,
    description: SITE_INFO.description,
  },
  twitter: {
    card: "summary",
    creator: PROFILE.twitterUsername, // Twitter username
    images: [SITE_INFO.ogImage],
    title: `${PROFILE.displayName} | ${PROFILE.jobTitle}`,
    description: SITE_INFO.description,
  },
  icons: SITE_INFO.metadataIcons,
};

export default async function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <script type="application/ld+json">
          {JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c")}
        </script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
