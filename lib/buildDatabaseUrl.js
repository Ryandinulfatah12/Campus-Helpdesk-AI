// Utility to build a Postgres DATABASE_URL from environment variables.
// This is CommonJS so it can be required by node scripts and imported by TS.
function buildDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const user = process.env.PGUSER;
  const pass = process.env.PGPASSWORD;
  const host = process.env.PGHOST || "localhost";
  const port = process.env.PGPORT || "5432";
  const db = process.env.PGDATABASE || "helpdesk";
  if (!user || !pass) return null;
  return `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(
    pass
  )}@${host}:${port}/${db}`;
}

function getDatabaseUrlOrThrow() {
  const url = buildDatabaseUrl();
  if (!url)
    throw new Error(
      "DATABASE_URL or PGUSER/PGPASSWORD must be set in environment"
    );
  return url;
}

module.exports = { buildDatabaseUrl, getDatabaseUrlOrThrow };
