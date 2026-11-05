import type { Metadata } from "next";
import { siteConfig } from "@/app/config/site.config";

export const metadata: Metadata = {
  title: "Software Engineer Portfolio | Ramesh Kumar",

  description:
    "Discover the portfolio of Ramesh Kumar, a Software Engineer specializing in Next.js, React, Node.js, and modern web applications.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Software Engineer Portfolio | Ramesh Kumar",

    description:
      "Discover the portfolio of Ramesh Kumar, a Software Engineer specializing in Next.js, React, Node.js, and modern web applications.",

    url: siteConfig.origin,
    siteName: siteConfig.name,
    type: "website",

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

    title: "Software Engineer Portfolio | Ramesh Kumar",

    description:
      "Discover the portfolio of Ramesh Kumar, a Software Engineer specializing in Next.js, React, Node.js, and modern web applications.",

    images: [siteConfig.og],
  },
};
