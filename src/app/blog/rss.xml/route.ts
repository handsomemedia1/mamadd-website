import { SITE_URL } from "@/lib/business";
import { getBlogCards } from "@/lib/blogPosts";
import { shareImage } from "@/lib/images";
import { toAbsoluteUrl } from "@/lib/blogSeo";

export const revalidate = 3600;

const xml = (text: string) => text.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Feed of the newest articles, used by feed readers and the Follow button in Google Discover. */
export async function GET() {
    const posts = (await getBlogCards()).filter((post) => post.topic).slice(0, 30);
    const items = posts.map((post) => `<item>
<title>${xml(post.title)}</title>
<link>${SITE_URL}${post.href}</link>
<guid isPermaLink="true">${SITE_URL}${post.href}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<description>${xml(post.excerpt)}</description>${post.image ? `\n<media:content url="${xml(toAbsoluteUrl(shareImage(post.image)))}" medium="image"/>` : ""}
</item>`);
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel>
<title>Mama DD's African Kitchen: Nigerian food explained</title>
<link>${SITE_URL}/blog</link>
<atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>Nigerian dishes explained, and where to eat them in Enschede.</description>
<language>en</language>
${items.join("\n")}
</channel></rss>`,
        { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
    );
}
