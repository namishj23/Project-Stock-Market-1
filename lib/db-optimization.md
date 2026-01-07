# Database Performance Optimization

## Google Sign-In Speed Issues

If Google sign-in is slow, check these:

### 1. Database Connection
- Ensure `DATABASE_URL` uses connection pooling (e.g., `?pgbouncer=true` for Supabase)
- Use a database close to your deployment region
- Check database connection limits

### 2. Prisma Connection Pooling
Add to `DATABASE_URL`:
```
postgresql://user:pass@host:5432/db?connection_limit=10&pool_timeout=20
```

### 3. Environment Variables
Ensure these are set:
- `DATABASE_URL` - with connection pooling
- `NEXTAUTH_SECRET` - generated securely
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` - valid credentials

### 4. Prisma Client Generation
Run after schema changes:
```bash
npx prisma generate
```

### 5. Database Indexes
Ensure indexes exist on:
- `User.email` (unique)
- `User.googleId` (unique)
- `Account.provider_providerAccountId` (unique)

These are created automatically by Prisma migrations.

