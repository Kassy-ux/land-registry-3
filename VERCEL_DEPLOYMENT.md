# Vercel Deployment Guide

This project can be deployed to Vercel in two ways:

## Option 1: Separate Deployments (Recommended)

### Deploy Frontend (apps/web)

1. **Create New Project** in Vercel
2. **Import** your GitHub repository
3. **Root Directory**: `apps/web`
4. **Framework Preset**: Vite
5. **Build Command**: `pnpm install && pnpm build` or leave default
6. **Output Directory**: `dist`
7. **Install Command**: `pnpm install`

**Environment Variables (Frontend):**
```
VITE_API_URL=https://your-api.vercel.app/api
VITE_LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
VITE_OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VITE_VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

### Deploy Backend (apps/api)

1. **Create New Project** in Vercel
2. **Import** your GitHub repository
3. **Root Directory**: `apps/api`
4. **Framework Preset**: Other
5. **Build Command**: `pnpm install && pnpm build`
6. **Output Directory**: `dist`
7. **Install Command**: `pnpm install`

**Environment Variables (Backend):**
```
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
PRIVATE_KEY=0x...
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
PORT=3001
FRONTEND_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

## Option 2: Monorepo Deployment

Deploy from root with `vercel.json` configuration (more complex, may require adjustments).

## Important Notes

### Client-Side Routing
The `vercel.json` and `_redirects` files ensure React Router works correctly by redirecting all routes to `index.html`.

### CORS Configuration
Make sure your backend's CORS settings allow your frontend domain:
```typescript
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'https://your-frontend.vercel.app'
  ]
}))
```

### Database Migrations
Run migrations before first deployment:
```bash
cd apps/api
npx prisma migrate deploy
```

Or add as a build command:
```bash
pnpm install && npx prisma migrate deploy && pnpm build
```

## Deployment Checklist

- [ ] Set all environment variables in Vercel dashboard
- [ ] Deploy API first and get the URL
- [ ] Update `VITE_API_URL` in frontend environment variables
- [ ] Deploy frontend with correct API URL
- [ ] Update `FRONTEND_URL` in backend to match frontend URL
- [ ] Test MetaMask connection on production
- [ ] Test authentication flow
- [ ] Test blockchain interactions

## Troubleshooting

**Build fails with Prisma error:**
- Add `postinstall: prisma generate` to package.json scripts
- Ensure `DATABASE_URL` is set in environment variables

**Routes return 404:**
- Check that `vercel.json` or `_redirects` file exists
- Verify rewrites configuration

**CORS errors:**
- Update `FRONTEND_URL` in backend environment variables
- Add production domain to CORS whitelist

**MetaMask not connecting:**
- Check browser console for errors
- Verify contract addresses in environment variables
- Ensure you're on Sepolia testnet
