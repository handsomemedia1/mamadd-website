"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import type { BlogCardData, Topic } from "@/lib/blogPosts";

const topics: [Topic, string][] = [
    ["dishes", "Dishes explained"],
    ["start", "New to Nigerian food"],
    ["enschede", "Order in Enschede"],
    ["students", "Students"],
    ["culture", "Culture and parties"],
];

/** Topic buttons and search above the articles. Without scripts, and for Google, every article is simply listed. */
export default function BlogBrowser({ posts }: { posts: BlogCardData[] }) {
    const [topic, setTopic] = useState<Topic | null>(null);
    const [query, setQuery] = useState("");

    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = posts.filter((post) => {
        const text = `${post.title} ${post.excerpt}`.toLowerCase();
        return (!topic || post.topic === topic) && words.every((word) => text.includes(word));
    });
    const everything = !topic && words.length === 0;

    return (
        <>
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-6">
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 lg:mx-0 lg:px-0 lg:pb-0 lg:flex-1" role="group" aria-label="Choose a topic">
                    {[[null, "All"] as const, ...topics].map(([id, label]) => (
                        <button
                            key={label}
                            type="button"
                            aria-pressed={topic === id}
                            onClick={() => setTopic(id)}
                            className="flex-shrink-0 rounded-full px-4 py-2 text-sm font-semibold border transition-colors"
                            style={
                                topic === id
                                    ? { background: "var(--color-accent-light)", borderColor: "var(--color-accent-light)", color: "#3A1D14" }
                                    : { background: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-text-light)" }
                            }
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <label className="relative block lg:w-60">
                    <span className="sr-only">Search the articles</span>
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--color-text-muted)" }} aria-hidden="true" />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search, for example egusi"
                        className="w-full rounded-full pl-10 pr-4 py-2 text-sm border"
                        style={{ background: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-text)" }}
                    />
                </label>
            </div>

            <p className="sr-only" aria-live="polite">{shown.length} articles</p>
            {shown.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                    {shown.map((post, i) => (
                        <BlogCard key={post.slug} post={post} lead={everything && i === 0} priority={everything && i === 0} />
                    ))}
                </div>
            ) : (
                <p className="clay-card p-8 text-center" style={{ color: "var(--color-text-light)" }}>
                    No article about that yet. Try a dish name, or choose &ldquo;All&rdquo; to see everything.
                </p>
            )}
        </>
    );
}
