import type { Metadata } from "next";
import { siteConfig } from "@/app/config/site.config";

export const metadata: Metadata = {
  title: "Ramesh Kumar | Software Engineer & Full Stack Developer",

  description:
    "Ramesh Kumar is a software engineer and full stack developer from Bihar, India. Explore his portfolio, software development projects, technical skills, experience and education.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Ramesh Kumar | Software Engineer & Full Stack Developer",

    description:
      "Ramesh Kumar is a software engineer and full stack developer from Bihar, India. Explore his portfolio, software development projects, technical skills, experience and education.",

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
    title: "Ramesh Kumar | Software Engineer & Full Stack Developer",
    description:
      "Ramesh Kumar is a software engineer and full stack developer from Bihar, India. Explore his portfolio, software development projects, technical skills, experience and education.",
    images: [siteConfig.og],
  },
};
