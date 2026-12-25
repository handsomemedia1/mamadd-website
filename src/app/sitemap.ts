import { prisma } from "@/lib/db";
import { EN_TO_NL } from "@/lib/routes";
import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Strictly use the production domain so Google Search Console doesn't reject URLs if Vercel overrides the env var
  const baseUrl = "https://mamadd.com";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/menu`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/legal`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/timetable`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/book`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/allergens`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/loyalty`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Dutch versions
  const dutchPages: MetadataRoute.Sitemap = Object.values(EN_TO_NL).map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Dynamic blog posts
  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.blogPost.findMany({
      where: {
        published: true,
        slug: { not: "elitech-experience" },
      },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });

    blogPages = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    // DB not available, skip dynamic pages
  }

  // Dynamic legal pages
  let legalPages: MetadataRoute.Sitemap = [];
  try {
    const pages = await prisma.legalPage.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true },
    });

    legalPages = pages.map((page) => ({
      url: `${baseUrl}/legal/${page.slug}`,
      lastModified: page.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));
  } catch {
    // DB not available, skip dynamic pages
  }

  return [...staticPages, ...dutchPages, ...blogPages, ...legalPages];
}
