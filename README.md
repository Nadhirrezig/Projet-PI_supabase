# Supabase Auth Demo

A minimal TypeScript demo app to test Supabase authentication (sign up, sign in, sign out).

## Prerequisites

- **Supabase** running locally: `supabase start` (from the `supabase` folder)
- **pnpm** installed

## Setup

```bash
cd demo-app
pnpm install
```

## Run

```bash
pnpm dev
```

Open **http://127.0.0.1:3000** in your browser.

## Test flow

1. **Sign up** – Enter any email and password (min 6 chars)
2. **Sign in** – Use the same credentials
3. **Sign out** – Click Sign Out
4. Check **Supabase Studio** at http://127.0.0.1:54323 → Authentication → Users

## Config

Keys are in `.env` (from your `supabase status` output). If auth fails, run:

```bash
supabase status -o env
```

and update `.env` with the correct `ANON_KEY` if your setup uses the legacy JWT format.
