import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Article preview", robots: { index: false, follow: false } };

/** Shows an article before it is published. Only for signed-in admins, like the rest of /admin. */
export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
    const post = await prisma.blogPost.findUnique({ where: { slug: (await params).slug } });
    if (!post) notFound();
    return <BlogArticle post={post} />;
}
