#!/usr/bin/env node
// Simple migration runner: applies .sql files in the scripts/ folder in lexical order
// and records applied filenames in a migrations table.

const fs = require("fs");
const path = require("path");
const { Client } = require("pg");
require("dotenv").config();

const SCRIPTS_DIR = path.join(__dirname);
const MIGRATION_TABLE = "migrations";

async function main() {
  // Use shared helper to build DB URL
  const { getDatabaseUrlOrThrow } = require(path.join(
    __dirname,
    "..",
    "lib",
    "buildDatabaseUrl"
  ));
  const databaseUrl = getDatabaseUrlOrThrow();
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    // ensure migrations table
    await client.query(`
      CREATE TABLE IF NOT EXISTS ${MIGRATION_TABLE} (
        id serial PRIMARY KEY,
        filename text UNIQUE NOT NULL,
        ran_at timestamptz DEFAULT now()
      )
    `);

    // read .sql files in scripts directory, ignore this file
    const files = fs
      .readdirSync(SCRIPTS_DIR)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    for (const file of files) {
      // check if applied
      const res = await client.query(
        `SELECT 1 FROM ${MIGRATION_TABLE} WHERE filename = $1`,
        [file]
      );
      if (res.rowCount > 0) {
        console.log(`Skipping already-applied migration: ${file}`);
        continue;
      }

      const sql = fs.readFileSync(path.join(SCRIPTS_DIR, file), "utf8");
      console.log(`Applying migration: ${file}...`);
      try {
        await client.query("BEGIN");
        await client.query(sql);
        await client.query(
          `INSERT INTO ${MIGRATION_TABLE}(filename) VALUES($1)`,
          [file]
        );
        await client.query("COMMIT");
        console.log(`Applied ${file}`);
      } catch (err) {
        await client.query("ROLLBACK");
        console.error(`Failed to apply ${file}:`, err.message || err);
        throw err;
      }
    }

    console.log("All migrations processed.");
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Migration runner error:", err);
  process.exit(1);
});
