import "server-only";
import { neon } from "@neondatabase/serverless";

/**
 * Shared Neon SQL client for server-side SONORA data access.
 * Never import this module into a Client Component or expose DATABASE_URL.
 */
const connectionString = process.env.DATABASE_URL;

export const neonSql = connectionString ? neon(connectionString) : null;

export async function verifyNeonConnection() {
  if (!neonSql) {
    return { configured: false as const, connected: false as const };
  }

  const rows = await neonSql`
    select
      current_database() as database_name,
      current_user as database_role,
      now() as checked_at
  `;

  return {
    configured: true as const,
    connected: true as const,
    database: rows[0]?.database_name as string,
    role: rows[0]?.database_role as string,
    checkedAt: rows[0]?.checked_at as string,
  };
}
