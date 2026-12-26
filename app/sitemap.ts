import type { MetadataRoute } from "next";
import { initialProjects } from "@/store/features/projectSlice";

const pages = [
  { path: "", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/projects", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/experiences", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/resume", changeFrequency: "monthly" as const, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://imramesh.in";

  const mainPages = pages.map((page) => ({
    url: `${origin}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const projectPages = initialProjects
    .filter((project) => project.status !== "building" && project._id)
    .map((project) => ({
      url: `${origin}/projects/${project._id}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...mainPages, ...projectPages];
}
