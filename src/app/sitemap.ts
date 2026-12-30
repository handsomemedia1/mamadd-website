import { prisma } from "@/lib/db";
import { toAbsoluteUrl } from "@/lib/blogSeo";
import { shareImage } from "@/lib/images";
import { EN_TO_NL, ONE_LANGUAGE_PAGES } from "@/lib/routes";
import { MetadataRoute } from "next";

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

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

  // Dutch versions, and pages that exist in Dutch or German only
  const dutchPages: MetadataRoute.Sitemap = [...Object.values(EN_TO_NL), ...ONE_LANGUAGE_PAGES].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Published articles. If the database fails, Google keeps getting the last complete list.
  const posts = await prisma.blogPost.findMany({
    where: {
      published: true,
      slug: { not: "elitech-experience" },
    },
    select: { slug: true, updatedAt: true, coverImage: true },
    orderBy: { updatedAt: "desc" },
  });

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    images: post.coverImage ? [toAbsoluteUrl(shareImage(post.coverImage)).replace(/&/g, "&amp;")] : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic legal pages
  const pages = await prisma.legalPage.findMany({
    where: { isActive: true },
    select: { slug: true, updatedAt: true },
  });

  const legalPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${baseUrl}/legal/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...staticPages, ...dutchPages, ...blogPages, ...legalPages];
}
