# SONORA Neon integration — staged migration

The existing SONORA application currently uses Supabase for authentication, storage and application queries. The Neon project is a separate PostgreSQL database already provisioned for SONORA. This branch adds the secure Neon server-side connection and a database health probe as the first migration step.

## Existing Neon project

- Project: `sonora-event-platform`
- Project ID: `old-dawn-66272924`
- Database: `sonora`
- Branch: `main`
- Role: `sonora_app`
- Region: AWS US East (Ohio)

## Configure

Set `DATABASE_URL` in local `.env.local` and in Vercel Development, Preview and Production environments. Use the pooled connection string from the Neon Console's Connect panel. Do not commit credentials or prefix the variable with `NEXT_PUBLIC_`.

## Verify

After setting the secret and deploying, request:

`GET /api/health/db`

A successful response confirms the server can connect to Neon and returns the database name and check time. It never returns credentials.

## Important migration boundary

Do not remove Supabase dependencies or switch existing authentication, storage, checkout, admin and organiser queries until their tables, constraints, indexes, authorization rules, transactional operations and storage requirements have been migrated and tested against Neon. The current 23-table Neon schema is not a drop-in replacement for the Supabase schema used by the marketplace feature branch.

Next migration steps:
1. Reconcile the existing Neon schema with the application's authoritative Supabase migrations.
2. Port database operations behind server-side repositories, preserving transaction boundaries and authorization.
3. Move authentication to a supported identity provider/session implementation; do not store passwords in Neon.
4. Migrate event media storage separately.
5. Run parity tests for checkout inventory, Paystack webhook idempotency, refunds, QR check-in, ledger and payouts before cutting over.
