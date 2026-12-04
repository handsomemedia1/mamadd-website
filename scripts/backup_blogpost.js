const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

async function run() {
    const connectionString =
        process.env.DATABASE_URL ||
        "postgresql://neondb_owner:npg_0XroGJ3uHNbV@ep-royal-wave-ail6oc54-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require";
    const client = new Client({ connectionString });
    await client.connect();

    const res = await client.query('SELECT * FROM "BlogPost" ORDER BY "createdAt" ASC');
    await client.end();

    const backupDir = path.join(process.cwd(), "backups");
    fs.mkdirSync(backupDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outPath = path.join(backupDir, `blogpost-backup-${stamp}.json`);
    fs.writeFileSync(outPath, JSON.stringify(res.rows, null, 2), "utf8");
    console.log(`Backed up ${res.rows.length} BlogPost rows to ${outPath}`);
}

run().catch((err) => {
    console.error("Backup failed:", err);
    process.exit(1);
});
