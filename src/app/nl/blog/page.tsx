import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BlogCard from "@/components/BlogCard";
import { dutchBlogCards } from "@/lib/dutchBlogPosts";

export const metadata: Metadata = pageMetadata(
    "/nl/blog",
    "Nigeriaans eten uitgelegd | Blog van Mama DD's Enschede",
    "Nieuw met Nigeriaans eten? Lees wat jollof, fufu en egusi zijn, hoe het smaakt en hoe je het in Enschede bestelt."
);

export default function DutchBlogPage() {
    return (
        <div className="max-w-6xl mx-auto px-6 pt-4 pb-14">
            <header className="mb-8">
                <h1 className="text-3xl md:text-5xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    Nigeriaans eten, uitgelegd
                </h1>
                <p style={{ color: "var(--color-text-muted)" }}>
                    Wat elk gerecht is, hoe het smaakt en hoe je het in Enschede bestelt.
                </p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {dutchBlogCards.map((post, i) => <BlogCard key={post.slug} post={post} language="nl" priority={i === 0} />)}
            </div>
        </div>
    );
}
