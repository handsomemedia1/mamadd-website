import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import BlogMarkdown from "@/components/BlogMarkdown";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Shield } from "lucide-react";

export const revalidate = 3600;

export async function generateStaticParams() {
    return prisma.legalPage.findMany({ where: { isActive: true }, select: { slug: true } });
}

/** The Dutch legal texts live next to the English ones. */
const isDutchLegal = (slug: string) => ["algemene-voorwaarden", "privacyverklaring"].includes(slug);

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const page = await prisma.legalPage.findUnique({ where: { slug } });
    if (!page || !page.isActive) return {};

    const dutch = isDutchLegal(slug);
    return pageMetadata(
        `/legal/${slug}`,
        `${page.title} | Mama DD's African Kitchen`,
        dutch
            ? `${page.title} van Mama DD's African Kitchen, thuiskeuken aan de Waalstraat in Enschede. Lees welke afspraken en regels er gelden als je bij ons bestelt.`
            : `${page.title} of Mama DD's African Kitchen, a home kitchen on Waalstraat in Enschede. Read which rules and agreements apply when you order from us.`
    );
}

export default async function LegalDetailPage({ params }: Props) {
    const { slug } = await params;
    const page = await prisma.legalPage.findUnique({ where: { slug } });

    if (!page || !page.isActive) notFound();

    const typeLabels: Record<string, string> = {
        terms: "Terms & Conditions",
        privacy: "Privacy Policy",
        "legal-notice": "Legal Notice",
        certificate: "Business Certificate",
        other: "Information",
    };

    return (
        <article lang={isDutchLegal(slug) ? "nl" : "en"} className="max-w-3xl mx-auto px-6 py-12">
            {/* Back link */}
            <Link
                href="/legal"
                className="inline-flex items-center gap-2 text-sm mb-8 hover:gap-3 transition-all"
                style={{ color: "var(--color-primary-light)" }}
            >
                <ArrowLeft size={16} />
                All Legal Documents
            </Link>

            {/* Header */}
            <header className="mb-8">
                <div
                    className="clay-badge inline-flex items-center gap-2 mb-4 px-3 py-1.5"
                    style={{ background: "var(--color-cream)", color: "var(--color-secondary)" }}
                >
                    <Shield size={12} /> {typeLabels[page.type] || "Information"}
                </div>
                <h1
                    className="text-3xl md:text-4xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    {page.title}
                </h1>
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
                    <Calendar size={14} />
                    Last updated:{" "}
                    {new Date(page.updatedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                    })}
                </div>
            </header>

            {/* Divider */}
            <div className="h-px w-16 mb-8" style={{ background: "var(--color-primary)" }} />

            {/* Content */}
            <div className="prose-mama"><BlogMarkdown content={page.content} /></div>

            {/* Footer */}
            <div className="clay-card-warm p-6 mt-12 text-center" style={{ background: "var(--color-surface-warm)" }}>
                <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                    Questions about this document? Contact us at{" "}
                    <a href="mailto:ddoptimistic@gmail.com" className="underline" style={{ color: "var(--color-primary-light)" }}>
                        ddoptimistic@gmail.com
                    </a>
                </p>
            </div>
        </article>
    );
}
