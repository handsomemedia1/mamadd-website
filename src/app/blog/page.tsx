import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getBlogCards } from "@/lib/blogPosts";
import BlogBrowser from "@/components/BlogBrowser";

const base = pageMetadata(
    "/blog",
    "Nigerian Food Explained: Dishes, Taste & Tips | Mama DD's",
    "New to Nigerian food? Find out what amala, egusi, ogbono and jollof taste like, how to eat them, and where to get them in Enschede."
);

export const metadata: Metadata = {
    ...base,
    alternates: { ...base.alternates, types: { "application/rss+xml": "/blog/rss.xml" } },
};

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export default async function BlogPage() {
    // `related` is only needed on the article pages
    const posts = (await getBlogCards()).map(({ related: _related, ...card }) => card);

    return (
        <div className="max-w-6xl mx-auto px-6 pt-4 pb-14">
            <header className="mb-6">
                <h1 className="text-3xl md:text-5xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    Nigerian food, explained
                </h1>
                <p style={{ color: "var(--color-text-muted)" }}>
                    What each dish is, how it tastes, and where to eat it in Enschede.
                </p>
            </header>
            <BlogBrowser posts={posts} />
        </div>
    );
}
