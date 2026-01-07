# Google Sign-In Setup Guide

## Fixed Issues

✅ Updated to NextAuth v5 API (using `auth()` instead of `getServerSession`)
✅ Fixed Prisma schema to match NextAuth requirements
✅ Simplified auth callbacks to avoid blocking
✅ Updated all API routes to use new NextAuth v5 API

## Setup Steps

### 1. Update Database Schema

Run migrations to update your database:

```bash
npx prisma migrate dev --name update_auth_schema
npx prisma generate
```

### 2. Environment Variables

Make sure these are set in your `.env` file:

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 3. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
7. Copy Client ID and Client Secret to `.env`

### 4. Test Sign-In

1. Start dev server: `npm run dev`
2. Click "Sign In" button
3. You should be redirected to Google
4. After authorization, you'll be redirected back to the app

## Troubleshooting

### Sign-in takes too long
- Check database connection (use connection pooling)
- Verify `DATABASE_URL` is correct
- Check database is accessible

### "Invalid credentials" error
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are correct
- Check redirect URI matches exactly in Google Console
- Ensure `NEXTAUTH_URL` matches your app URL

### Database errors
- Run `npx prisma generate` after schema changes
- Run `npx prisma migrate dev` to apply migrations
- Check Prisma schema matches database

### Session not persisting
- Verify `NEXTAUTH_SECRET` is set
- Check cookies are enabled in browser
- Ensure database sessions table exists

## Next Steps

After successful sign-in:
1. User will be created automatically in database
2. Session will be stored in database
3. User can access protected routes
4. Add age verification flow if needed

