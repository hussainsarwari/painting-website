import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const text = fs.readFileSync(filePath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnvFile(path.join(root, ".env.local"));
loadEnvFile(path.join(root, ".env"));

const host = process.env.MYSQL_HOST || "127.0.0.1";
const port = Number(process.env.MYSQL_PORT || 3306);
const user = process.env.MYSQL_USER || "root";
const password = process.env.MYSQL_PASSWORD || "";
const database = process.env.MYSQL_DATABASE || "aria";

async function main() {
  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await connection.query(`USE \`${database}\``);

  const schema = fs.readFileSync(path.join(root, "database", "schema.sql"), "utf8");
  try {
    await connection.query(schema);
  } catch (error) {
    // Re-runs may hit duplicate index names; still ensure CMS table exists.
    if (!/duplicate key name/i.test(String(error.message || ""))) {
      throw error;
    }
    await connection.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        content_key VARCHAR(64) PRIMARY KEY,
        payload JSON NOT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
  }

  const seedPath = path.join(root, "database", "seed.sql");
  if (fs.existsSync(seedPath)) {
    const seed = fs.readFileSync(seedPath, "utf8");
    await connection.query(seed);
  }

  await connection.end();
  console.log(`Database ready: ${database}`);
}

main().catch((error) => {
  console.error("Database setup failed:", error.message);
  process.exit(1);
});
