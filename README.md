# Daily Stock Prediction Contest (India)

A skill-based daily stock prediction contest web application built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Shadcn UI**, **PostgreSQL**, **Prisma**, and **NextAuth**.

## Features

- ✅ **Google OAuth Authentication** - Secure login with Google accounts
- ✅ **Daily Predictions** - Submit one prediction per day (9:00-9:30 AM IST)
- ✅ **NSE Stocks** - Predict on NIFTY 50 stocks
- ✅ **AI Predictions** - Auto-generated AI predictions using technical indicators
- ✅ **Auto Evaluation** - Automatic evaluation at 4:00 PM IST
- ✅ **Leaderboards** - Daily and overall leaderboards with stats
- ✅ **Prize System** - ₹300 daily prize, ₹10,000/month cap
- ✅ **Legal Pages** - Terms, Privacy, Disclaimer, Skill-based notice

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes, NextAuth v5
- **Database**: PostgreSQL (free tier), Prisma ORM
- **Infrastructure**: Vercel (with Cron Jobs)

## Prerequisites

- Node.js 18+ and npm/pnpm
- PostgreSQL database (local or cloud)
- Google OAuth credentials

## Setup Instructions

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd stock-prediction-contest
npm install
# or
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/stock_contest?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cron Security
CRON_SECRET="your-secure-random-secret"

# EOD Data API (optional)
EOD_API_KEY="your-eod-api-key"
EOD_API_URL="https://api.example.com/eod"
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

**Get Google OAuth Credentials:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

### 3. Database Setup

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database with NSE stocks
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
stock-prediction-contest/
├── app/
│   ├── (app)/              # Auth-protected routes
│   │   ├── dashboard/     # User dashboard
│   │   ├── prediction/     # Prediction submission
│   │   ├── leaderboard/    # Leaderboards
│   │   └── profile/        # User profile
│   ├── api/                # API routes
│   │   ├── auth/           # NextAuth routes
│   │   ├── cron/           # Cron job endpoints
│   │   ├── prediction/     # Prediction APIs
│   │   ├── leaderboard/   # Leaderboard APIs
│   │   └── user/          # User APIs
│   ├── legal/              # Legal pages
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── layout/             # Layout components
│   └── prediction/         # Prediction components
├── lib/
│   ├── prisma.ts          # Prisma client
│   ├── auth.ts            # NextAuth config
│   ├── time.ts            # IST time helpers
│   ├── contest.ts         # Contest rules
│   └── aiEngine.ts        # AI prediction engine
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Database seed script
└── public/                # Static assets
```

## Cron Jobs

The app uses scheduled cron jobs for:
1. **AI Predictions** (8:45 AM IST) - Generate AI predictions for all stocks
2. **Fetch EOD Data** (10:00 AM IST) - Fetch end-of-day prices from API
3. **Evaluate Contest** (4:15 PM IST) - Evaluate predictions and select winners

### Vercel Cron Setup

Cron jobs are configured in `vercel.json`. For Vercel deployment:
- Cron jobs run automatically on Vercel
- Ensure `CRON_SECRET` is set in Vercel environment variables
- Cron requests include `x-cron-secret` header automatically

### Manual Testing

Test cron jobs locally:

```bash
# AI Predictions
curl -X POST http://localhost:3000/api/cron/ai-predictions \
  -H "x-cron-secret: your-cron-secret"

# Fetch EOD
curl -X POST http://localhost:3000/api/cron/fetch-eod \
  -H "x-cron-secret: your-cron-secret"

# Evaluate Day
curl -X POST http://localhost:3000/api/cron/evaluate-day \
  -H "x-cron-secret: your-cron-secret"
```

## EOD Data Integration

The `fetch-eod` cron job needs integration with an EOD data provider. Options:

1. **Alpha Vantage** - Free tier available
2. **Twelve Data** - Free tier available
3. **Yahoo Finance** - Free (unofficial API)
4. **NSE Official APIs** - If available

Update `app/api/cron/fetch-eod/route.ts` with your chosen provider.

## Contest Rules

- **Submission Window**: 9:00-9:30 AM IST (trading days only)
- **One Prediction Per Day**: Each user can submit one prediction per day
- **Minimum Justification**: 50 words required
- **Win Condition**: Stock must move ≥0.5% in predicted direction (open to close)
- **Winner Selection**: Highest absolute move percentage wins (tie-breaker: earlier submission)
- **Prize**: ₹300 per day (₹10,000/month cap)

## Database Schema

Key models:
- `User` - User accounts and stats
- `Stock` - NSE stocks
- `DailyPrediction` - User predictions
- `AIPrediction` - AI-generated predictions
- `EODPrice` - End-of-day price data
- `DailyResult` - Daily contest results
- `Reward` - Prize records

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

Vercel automatically:
- Runs Prisma migrations
- Sets up cron jobs
- Handles serverless functions

### Database

Use a free PostgreSQL provider:
- [Supabase](https://supabase.com) (recommended)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)
- [Render](https://render.com)

## Legal Compliance

This app is designed as a **skill-based contest** under Indian law. Ensure:
- Terms & Conditions are clear
- Privacy Policy is compliant with Indian data protection laws
- Skill-based notice is prominently displayed
- Age verification (18+) is enforced

## Development

```bash
# Run dev server
npm run dev

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Open Prisma Studio
npm run prisma:studio

# Seed database
npm run db:seed
```

## License

This project is for educational purposes. Ensure compliance with local laws before deploying.

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

**Note**: This is a skill-based educational contest. It does not constitute investment advice. Participants must be 18+ years old.

