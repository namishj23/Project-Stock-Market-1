# Environment Variables Setup

## Quick Fix for MissingSecret Error

The error `MissingSecret: Please define a 'secret'` means `NEXTAUTH_SECRET` is not set.

### Steps to Fix:

1. **Create/Update `.env` file** in the root directory:

```bash
# Generate a secret (run this command):
openssl rand -base64 32
```

2. **Add to `.env` file:**

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/stock_contest?schema=public"

# NextAuth (REQUIRED - Use the secret from step 1)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="49ig/p6Hu/bJhbOnmyuZz6k7RxwjwP80/35xLR8z7Ro="

# Google OAuth (REQUIRED for sign-in)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cron Security (REQUIRED for cron jobs)
CRON_SECRET="your-secure-random-secret-here"

# EOD Data API (optional)
EOD_API_KEY="your-eod-api-key-optional"
```

3. **Restart your dev server:**
```bash
npm run dev
```

## Required Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ Yes | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | ✅ Yes | Random secret for NextAuth (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | ✅ Yes | Your app URL (http://localhost:3000 for dev) |
| `GOOGLE_CLIENT_ID` | ✅ Yes | From Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | ✅ Yes | From Google Cloud Console |
| `CRON_SECRET` | ✅ Yes | Random secret for cron job security |
| `EOD_API_KEY` | ❌ No | Optional, for fetching stock prices |

## Generate Secrets

Run these commands to generate secure secrets:

```bash
# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Generate CRON_SECRET
openssl rand -base64 32
```

## Important Notes

- ⚠️ **Never commit `.env` file to git** (it's in .gitignore)
- ⚠️ **Use different secrets for production**
- ⚠️ **Keep secrets secure and private**

