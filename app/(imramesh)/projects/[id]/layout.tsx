import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio/projects";
import { siteConfig } from "@/app/config/site.config";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ _id }) => ({ id: _id }));
}

type Props = {
  children: ReactNode;
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item._id === id);

  if (!project) return {};

  const description =
    project.description[0]?.slice(0, 155) ||
    `${project.title} project by Ramesh Kumar.`;

  return {
    title: `${project.title} | Ramesh Kumar Project`,
    description,
    alternates: {
      canonical: `/projects/${project._id}`,
    },
    openGraph: {
      title: `${project.title} | Ramesh Kumar`,
      description,
      url: `/projects/${project._id}`,
      type: "website",
      images: [
        {
          url: project.image.dark.url,
          width: 1200,
          height: 630,
          alt: `${project.title} project by Ramesh Kumar`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Ramesh Kumar`,
      description,
      images: [project.image.dark.url],
    },
  };
}

export default async function ProjectLayout({ children, params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item._id === id);
  if (!project) notFound();

  const projectUrl = `${siteConfig.origin}/projects/${project._id}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${projectUrl}#project`,
    name: project.title,
    description: project.description.join(" "),
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    url: projectUrl,
    image: new URL(project.image.dark.url, siteConfig.origin).href,
    author: {
      "@id": `${siteConfig.origin}/#person`,
    },
    creator: {
      "@id": `${siteConfig.origin}/#person`,
    },
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
    ...(project.links.site ? { downloadUrl: project.links.site } : {}),
    keywords: project.stack.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
