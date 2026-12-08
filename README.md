# SONORA — Event ticketing platform

SONORA is an event discovery and ticketing marketplace. This repository is the application source of truth; the existing Neon project is the database source of truth.

## Product direction
- Premium dark editorial interface, electric violet accents, immersive event photography and restrained glass effects.
- Attendees discover events, register, pay securely and receive digital tickets.
- Organisers create and manage events, ticket types, attendees and payouts.
- Platform administrators manage organisers, events, commission rules, payments and platform settings.
- Default platform commission: 5%, configurable globally and with organiser/event overrides.
- NGN amounts are stored as integer minor units (kobo), never floating point.

## Existing Neon database — DO NOT RECREATE
Project: sonar-event-platform. Project ID: old-dawn-66272924. Database: sonora. Default branch: main.
The existing database already contains 23 application tables, including profiles, organisers, events, categories, assets, ticket types, orders, Paystack transactions, tickets, check-ins, commission rules, ledger entries, payouts, refunds, email logs, notifications, audit logs, newsletter subscribers and platform settings. Preserve this database and its data. Do not create a replacement project or reset the database.
The application connects through server-only DATABASE_URL. Never expose it through a NEXT_PUBLIC_ variable or commit credentials.

## Stack
Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Lucide, Neon Postgres, Google OAuth, Paystack, Resend, Cloudinary and Vercel.

## Local development
1. Install Node.js 20+.
2. Copy .env.example to .env.local.
3. Set DATABASE_URL to the pooled connection string from the existing Neon project.
4. Run npm install.
5. Run npm run dev.

## Current implementation
The first build milestone includes the public discovery experience, category navigation, event listing and detail routes, responsive SONORA design system, and server-side read access to the existing Neon event/category schema. The database currently has no events or profiles; the discovery UI therefore shows an intentional empty state until events are created.
Google OAuth, organiser onboarding writes, ticket inventory, Paystack checkout/webhooks, ticket issuance, email delivery, QR check-in, payouts and admin operations are staged for subsequent implementation. Disabled checkout and sign-in controls are not live functionality.

## Financial and security requirements
All financial state changes must be server-side, use integer minor units, enforce inventory atomically and be idempotent. Paid tickets are issued only after server-side Paystack verification. Webhook signatures must be verified. Commission and organiser balances are recorded in the ledger, never derived from client-submitted values.