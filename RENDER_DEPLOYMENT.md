# Render Deployment Environment Variables

Add these environment variables in your Render dashboard (Settings → Environment):

## Required Variables

### Database
```
DATABASE_URL=your_postgresql_connection_string_from_neon
```
Example: `postgresql://neondb_owner:password@ep-xxx.aws.neon.tech/neondb?sslmode=require`

### Authentication
```
JWT_SECRET=my_babys_project
```
(or use a more secure random string in production)

### Blockchain
```
PRIVATE_KEY=0x7655cff0b6e766fc4c8a028ee89e1bd4d1d97d66383af12b011e27f4693af669
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### Contract Addresses
```
LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

### API Configuration
```
PORT=3001
FRONTEND_URL=https://land-registry-v2.vercel.app
NODE_ENV=production
```

## Build & Deploy Commands

### Build Command (Render Dashboard)
```bash
pnpm install && pnpm --filter api build
```

Or if root directory is set to `apps/api`:
```bash
pnpm install && pnpm build
```

### Start Command
```bash
cd apps/api && node dist/index.js
```

Or if root directory is set to `apps/api`:
```bash
node dist/index.js
```

## Pre-Deploy Command (Optional)
Run database migrations automatically:
```bash
cd apps/api && npx prisma migrate deploy
```

## Important Notes

1. **CORS is now configured** to allow:
   - https://land-registry-v2.vercel.app (production frontend)
   - Your custom FRONTEND_URL if set
   - localhost ports for development

2. **After updating environment variables**, you need to:
   - **Manual Deploy** or **Redeploy** in Render dashboard
   - The service won't automatically pick up new env vars

3. **Database Connection**:
   - Use Neon PostgreSQL connection string
   - Make sure `sslmode=require` is in the connection string
   - Test connection from Render's shell if needed

4. **First Deployment**:
   - Run migrations: `npx prisma migrate deploy`
   - Optionally seed data: `npx ts-node prisma/seed.ts`

## Troubleshooting

### CORS Errors Still Appearing?
- Check that `FRONTEND_URL` matches your exact Vercel URL
- Redeploy the backend after adding environment variables
- Clear browser cache

### Build Fails?
- Ensure all dependencies are in `package.json`
- Check that Prisma client generates before build
- View full logs in Render dashboard

### Database Connection Fails?
- Verify DATABASE_URL is correct
- Check Neon database is active
- Ensure SSL mode is enabled
