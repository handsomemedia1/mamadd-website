const { Client } = require("pg");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const CLUSTER_DIR = path.join(process.cwd(), "content", "cluster4-students");
const PLACEHOLDER_RE = /\[(CONFIRM|MAMA DD TO|ADD:|OPTIONAL)/i;

function parseFrontMatter(raw) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) throw new Error("Missing YAML front-matter");
    const yamlText = match[1];
    const body = match[2].trim();

    const getScalar = (key) => {
        const m = yamlText.match(new RegExp(`^${key}:\\s*"([^"]*)"`, "m"));
        return m ? m[1] : null;
    };

    const getList = (key) => {
        const m = yamlText.match(new RegExp(`^${key}:\\s*\\r?\\n((?:\\s+-\\s+.*\\r?\\n?)*)`, "m"));
        if (!m) return [];
        return [...m[1].matchAll(/^\s+-\s+"([^"]+)"/gm)].map((x) => x[1]);
    };

    const firstImgMatch = body.match(/^!\[([^\]]*)\]\(([^)]+)\)/m);

    return {
        title: getScalar("title"),
        slug: getScalar("slug"),
        metaTitle: getScalar("meta_title"),
        metaDescription: getScalar("meta_description"),
        primaryKeyword: getScalar("focus_keyword"),
        secondaryKeywords: getList("secondary_keywords").join(", "),
        cluster: getScalar("cluster"),
        clusterRole: getScalar("cluster_role") || "",
        authorBio: getScalar("author_bio") || "",
        publishCondition: getScalar("publish_condition"),
        relatedArticles: [
            ...getList("cluster"),
            ...getList("existing"),
        ]
            .map((p) => p.replace(/^\/blog\//, ""))
            .join(","),
        coverImage: firstImgMatch ? firstImgMatch[2] : null,
        coverImageAlt: firstImgMatch ? firstImgMatch[1] : null,
        body,
        raw,
    };
}

function makeExcerpt(body) {
    const firstPara = body
        .split(/\r?\n\r?\n+/)
        .map((b) => b.trim())
        .find((b) => b && !b.startsWith("!") && !b.startsWith("#") && !b.startsWith("**Quick answer:**"));
    if (!firstPara) return null;
    const clean = firstPara.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
    return clean.length > 220 ? `${clean.slice(0, 217)}...` : clean;
}

async function run() {
    const wantPublish = process.argv.includes("--publish");
    const slugsArg = process.argv.find((a) => a.startsWith("--slugs="));
    const onlySlugs = slugsArg
        ? new Set(slugsArg.slice("--slugs=".length).split(",").map((s) => s.trim()).filter(Boolean))
        : null;

    const files = fs
        .readdirSync(CLUSTER_DIR)
        .filter((f) => f.endsWith(".md"))
        .filter((f) => !onlySlugs || onlySlugs.has(f.replace(/\.md$/, "")))
        .sort();

    const connectionString =
        process.env.DATABASE_URL ||
        "postgresql://neondb_owner:npg_0XroGJ3uHNbV@ep-royal-wave-ail6oc54-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require";
    const client = new Client({ connectionString });
    await client.connect();

    for (const file of files) {
        const raw = fs.readFileSync(path.join(CLUSTER_DIR, file), "utf8");
        const post = parseFrontMatter(raw);

        const hasPlaceholder = PLACEHOLDER_RE.test(post.raw);
        if (wantPublish && (hasPlaceholder || post.publishCondition)) {
            throw new Error(
                `Publishing blocked for "${post.slug}": contains unresolved placeholders or publish_condition.`
            );
        }

        // Always save as draft unless --publish is passed AND guard passes
        const published = wantPublish ? true : false;
        const isPillar = post.clusterRole.toUpperCase().includes("PILLAR");
        const excerpt = makeExcerpt(post.body);
        const category = "Student Guides";
        const tags = [post.primaryKeyword, post.secondaryKeywords].filter(Boolean).join(", ");
        const targetPage = "/menu";

        const existing = await client.query('SELECT id FROM "BlogPost" WHERE slug = $1', [post.slug]);
        if (existing.rows.length > 0) {
            await client.query(
                `UPDATE "BlogPost" SET
                    title = $1, excerpt = $2, content = $3, "metaTitle" = $4, "metaDescription" = $5,
                    "primaryKeyword" = $6, "secondaryKeywords" = $7, category = $8, tags = $9, cluster = $10,
                    "isPillar" = $11, "targetPage" = $12, "relatedArticles" = $13,
                    "coverImage" = $14, "coverImageAlt" = $15, published = $16, "updatedAt" = NOW()
                 WHERE slug = $17`,
                [
                    post.title,
                    excerpt,
                    post.body,
                    post.metaTitle,
                    post.metaDescription,
                    post.primaryKeyword,
                    post.secondaryKeywords,
                    category,
                    tags,
                    post.cluster,
                    isPillar,
                    targetPage,
                    post.relatedArticles,
                    post.coverImage,
                    post.coverImageAlt,
                    published,
                    post.slug,
                ]
            );
            console.log(`Updated draft: ${post.slug} (published=${published})`);
        } else {
            const id = "cl" + crypto.randomBytes(10).toString("hex");
            await client.query(
                `INSERT INTO "BlogPost" (
                    id, title, slug, excerpt, content, "metaTitle", "metaDescription",
                    "primaryKeyword", "secondaryKeywords", category, tags, cluster,
                    "isPillar", "targetPage", "relatedArticles", "coverImage", "coverImageAlt",
                    published, "createdAt", "updatedAt"
                ) VALUES (
                    $1, $2, $3, $4, $5, $6, $7,
                    $8, $9, $10, $11, $12,
                    $13, $14, $15, $16, $17,
                    $18, NOW(), NOW()
                )`,
                [
                    id,
                    post.title,
                    post.slug,
                    excerpt,
                    post.body,
                    post.metaTitle,
                    post.metaDescription,
                    post.primaryKeyword,
                    post.secondaryKeywords,
                    category,
                    tags,
                    post.cluster,
                    isPillar,
                    targetPage,
                    post.relatedArticles,
                    post.coverImage,
                    post.coverImageAlt,
                    published,
                ]
            );
            console.log(`Inserted draft: ${post.slug} (published=${published})`);
        }
    }

    await client.end();
}

run().catch((err) => {
    console.error("Seed failed:", err.message);
    process.exit(1);
});
