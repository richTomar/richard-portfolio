import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const pageTitle = `${siteConfig.name} — Data Science & AI Student, Full-Stack Developer`;

export const metadata: Metadata = {
  // No production URL yet (see the TODO in lib/site-config.ts) — metadataBase,
  // canonical, and openGraph.url are only set once siteConfig.url is real, so
  // we never ship an invented domain. Next falls back to http://localhost:3000
  // for resolving relative OG/Twitter image URLs until then, which is the
  // correct signal that this hasn't been wired up for production yet.
  ...(siteConfig.url ? { metadataBase: new URL(siteConfig.url) } : {}),
  title: {
    default: pageTitle,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
  keywords: [
    "Richard Tetteh Omar",
    "Data Science Portfolio",
    "AI Student Portfolio",
    "Full-Stack Developer",
    "Open University of Kenya",
    "Next.js Developer",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  ...(siteConfig.url ? { alternates: { canonical: siteConfig.url } } : {}),
  openGraph: {
    type: "website",
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    title: pageTitle,
    description: siteConfig.tagline,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Data Science & AI Student",
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    email: siteConfig.email,
    sameAs: [siteConfig.links.github, ...(siteConfig.links.linkedin ? [siteConfig.links.linkedin] : [])],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Open University of Kenya",
    },
    knowsAbout: [
      "Data Science",
      "Machine Learning Fundamentals",
      "Web Development",
      "Next.js",
      "AI Workflow Automation",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
