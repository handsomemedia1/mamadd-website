const { Client } = require("pg");

const CLUSTER4_SLUGS = [
    "african-food-enschede-international-students",
    "christmas-away-from-home-enschede-international-students",
    "student-budget-food-enschede-cook-or-order",
    "student-house-group-order-nigerian-food-enschede",
    "moving-to-enschede-from-nigeria-or-ghana",
    "send-food-to-your-child-in-enschede",
];

async function run() {
    const connectionString =
        process.env.DATABASE_URL ||
        "postgresql://neondb_owner:npg_0XroGJ3uHNbV@ep-royal-wave-ail6oc54-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require";
    const client = new Client({ connectionString });
    await client.connect();

    const res = await client.query(
        'DELETE FROM "BlogPost" WHERE slug = ANY($1::text[]) RETURNING slug',
        [CLUSTER4_SLUGS]
    );
    await client.end();

    console.log(`Rolled back ${res.rowCount} cluster4 posts:`, res.rows.map((r) => r.slug));
}

run().catch((err) => {
    console.error("Rollback failed:", err);
    process.exit(1);
});
