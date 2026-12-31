import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
// import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import DocumentReveal from "./document-reveal";
import { ThemeProvider } from "@/providers/theme-provider";
import ReduxProvider from "@/providers/redux-provider";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/app/config/site.config";

const geistSans = localFont({
  src: "../public/fonts/geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../public/fonts/geistmono.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const personId = `${siteConfig.origin}/#person`;
const websiteId = `${siteConfig.origin}/#website`;
const webpageId = `${siteConfig.origin}/#webpage`;
const profilePageId = `${siteConfig.origin}/#profilepage`;

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Person",
      "@id": personId,

      name: siteConfig.creator.name,

      url: siteConfig.creator.url,

      jobTitle: "Software Engineer",

      description:
        "Ramesh Kumar is a software engineer and full stack developer from Bihar, India, specializing in Next.js, React, Node.js, TypeScript, and modern web applications.",

      image: {
        "@type": "ImageObject",
        "@id": `${siteConfig.origin}/#profileimage`,
        url: `${siteConfig.origin}/avatar.png`,
        width: 110,
        height: 110,
        caption: "Ramesh Kumar profile photo",
      },

      address: {
        "@type": "PostalAddress",
        addressRegion: "Bihar",
        addressCountry: "IN",
      },

      knowsAbout: [
        "Next.js",
        "React",
        "Node.js",
        "TypeScript",
        "JavaScript",
        "Full Stack Development",
        "MERN Stack",
      ],

      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Lovely Professional University",
          url: "https://www.lpu.in/",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "B. R. Ambedkar Bihar University",
          url: "https://brabu.ac.in/",
        },
      ],

      sameAs: [
        siteConfig.socials.github,
        siteConfig.socials.linkedin,
      ],
    },

    {
      "@type": "WebSite",
      "@id": websiteId,

      url: siteConfig.origin,

      name: siteConfig.name,

      description: siteConfig.description,

      publisher: {
        "@id": personId,
      },
    },

    {
      "@type": "WebPage",
      "@id": webpageId,

      url: siteConfig.origin,

      name: siteConfig.title,

      description: siteConfig.description,

      isPartOf: {
        "@id": websiteId,
      },

      about: {
        "@id": personId,
      },

      mainEntity: {
        "@id": personId,
      },
    },

    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: siteConfig.origin,
      name: "Ramesh Kumar - Software Engineer Portfolio",
      description: siteConfig.description,
      isPartOf: {
        "@id": websiteId,
      },
      mainEntity: {
        "@id": personId,
      },
      primaryImageOfPage: {
        "@id": `${siteConfig.origin}/#profileimage`,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),

  title: {
    default: siteConfig.title,
    template: "%s | Ramesh Kumar",
  },

  description: siteConfig.description,

  keywords: siteConfig.keywords,

  authors: [
    {
      name: siteConfig.creator.name,
      url: siteConfig.creator.url,
    },
  ],

  creator: siteConfig.creator.name,
  publisher: siteConfig.creator.name,

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.origin,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,

    images: [
      {
        url: siteConfig.og,
        width: 1200,
        height: 630,
        alt: "Ramesh Kumar - Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@rameshdotin",
    images: [siteConfig.og],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "t9Ra_CsuIKh8lUFVjsatkOcdPkU2oR08-smkWqUUMSA",
  },
};

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f8fafc",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#020617",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ReduxProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <DocumentReveal />
            <Toaster richColors />

            <main>{children}</main>

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData),
              }}
            />
          </ThemeProvider>
        </ReduxProvider>

        {/* Google Analytics */}
        {/* <GoogleAnalytics gaId="G-XXXXXXXXXX" /> */}
      </body>
    </html>
  );
}
