import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { getExtendedBlogMeta, toAbsoluteUrl } from "@/lib/blogSeo";
import { prisma } from "@/lib/db";
import { shareImage } from "@/lib/images";
import { INDEX, pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export async function generateStaticParams() {
    return prisma.blogPost.findMany({ where: { published: true }, select: { slug: true } });
}

const getPost = cache((slug: string) => {
    const load = () => prisma.blogPost.findFirst({ where: { slug, published: true } });
    return load().catch(load); // the database can be asleep
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return {};

    const extMeta = getExtendedBlogMeta(slug);
    const path = `/blog/${slug}`;
    const title = post.metaTitle || post.title;
    const description = post.metaDescription || post.excerpt || undefined;
    const ogTitle = extMeta?.ogTitle || title;
    const ogDescription = extMeta?.ogDescription || description;
    const cover = extMeta?.ogImage || post.coverImage;
    const images = [cover ? toAbsoluteUrl(shareImage(cover)) : "/og.jpg"];

    return {
        title,
        description,
        robots: slug === "elitech-experience" ? { index: false, follow: true } : INDEX,
        alternates: pageAlternates(path),
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: toAbsoluteUrl(path),
            siteName: "Mama DD's African Kitchen",
            images,
            type: "article",
            publishedTime: post.createdAt.toISOString(),
            modifiedTime: post.updatedAt.toISOString(),
        },
        twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const post = await getPost((await params).slug);
    if (!post) notFound();
    return <BlogArticle post={post} />;
}
