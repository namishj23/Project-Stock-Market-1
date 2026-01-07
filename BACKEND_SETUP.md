# Backend Setup Guide

## ✅ Complete Backend Implementation

All API routes have been rewritten with proper error handling and authentication.

## Environment Variables Required

Create a `.env` file with:

```env
# Database (REQUIRED)
DATABASE_URL="postgresql://user:password@localhost:5432/stock_contest"

# NextAuth (REQUIRED)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# Google OAuth (REQUIRED)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cron Security (REQUIRED for cron jobs)
CRON_SECRET="generate-with-openssl-rand-base64-32"
```

## Quick Setup

1. **Generate secrets:**
```bash
openssl rand -base64 32  # For NEXTAUTH_SECRET
openssl rand -base64 32  # For CRON_SECRET
```

2. **Run database migrations:**
```bash
npx prisma generate
npx prisma migrate dev
npm run db:seed
```

3. **Start server:**
```bash
npm run dev
```

## API Routes

### Authentication
- `GET/POST /api/auth/[...nextauth]` - NextAuth handlers

### User
- `GET /api/user/me` - Get current user profile

### Stocks
- `GET /api/stocks/list` - List all active stocks

### Predictions
- `GET /api/prediction/today` - Get today's prediction
- `POST /api/prediction/submit` - Submit a prediction
- `GET /api/prediction/recent` - Get recent predictions
- `GET /api/prediction/history` - Get full prediction history

### Leaderboard
- `GET /api/leaderboard/overall` - Overall leaderboard
- `GET /api/leaderboard/daily?date=YYYY-MM-DD` - Daily winners

### Cron Jobs
- `POST /api/cron/ai-predictions` - Generate AI predictions
- `POST /api/cron/fetch-eod` - Fetch EOD prices
- `POST /api/cron/evaluate-day` - Evaluate daily contest

## Error Handling

All routes now have:
- ✅ Proper error handling
- ✅ Authentication checks
- ✅ Input validation
- ✅ Database error handling
- ✅ Consistent response format

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env`

## Troubleshooting

### "MissingSecret" error
- Set `NEXTAUTH_SECRET` in `.env`

### Database errors
- Run `npx prisma generate`
- Run `npx prisma migrate dev`
- Check `DATABASE_URL` is correct

### Google sign-in not working
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- Check redirect URI matches exactly
- Ensure `NEXTAUTH_URL` is correct

### API returning 500 errors
- Check server logs
- Verify database connection
- Ensure all env variables are set

