import { cache } from "react";
import { prisma } from "@/lib/db";

export type Topic = "dishes" | "start" | "enschede" | "students" | "culture";

export interface BlogCardData {
    href: string;
    slug: string;
    title: string;
    excerpt: string;
    image: string | null;
    topic: Topic | null;
    date: string;
    minutes: number;
}

const TOPIC_BY_CATEGORY: Record<string, Topic> = {
    "Dishes Explained": "dishes",
    "Beginner Guides": "start",
    "Local Guide": "enschede",
    Informational: "enschede",
    Catering: "enschede",
    "Student Guides": "students",
    Culture: "culture",
};

export function readMinutes(content: string): number {
    return Math.max(1, Math.ceil(content.split(/\s+/).length / 200));
}

/** Every published article, newest first, with only what a card needs. */
export const getBlogCards = cache(async (): Promise<(BlogCardData & { related: string[] })[]> => {
    const load = () => prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
    const posts = await load().catch(load); // the database can be asleep
    return posts.map((post) => ({
        href: `/blog/${post.slug}`,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt ?? "",
        image: post.coverImage,
        topic: TOPIC_BY_CATEGORY[post.category ?? ""] ?? null,
        date: post.createdAt.toISOString(),
        minutes: readMinutes(post.content),
        related: (post.relatedArticles ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    }));
});

/**
 * Six articles to read next. The next three in a fixed circle come along every time, so each
 * article is linked from at least three others and none is left on its own.
 */
export async function getRelatedCards(slug: string, count = 6): Promise<BlogCardData[]> {
    const cards = (await getBlogCards()).filter((card) => card.topic);
    const current = cards.find((card) => card.slug === slug);
    const others = cards.filter((card) => card.slug !== slug);
    if (!current) return others.slice(0, count);

    const circle = [...cards].sort((a, b) => `${a.topic}${a.slug}`.localeCompare(`${b.topic}${b.slug}`));
    const at = circle.findIndex((card) => card.slug === slug);
    const next = [1, 2, 3].map((step) => circle[(at + step) % circle.length]).filter((card) => card.slug !== slug);

    const chosen = current.related.map((s) => others.find((card) => card.slug === s)).filter((card) => card !== undefined);
    const sameTopic = others.filter((card) => card.topic === current.topic);
    return [...new Set([...chosen.slice(0, count - 3), ...next, ...chosen, ...sameTopic, ...others])].slice(0, count);
}
