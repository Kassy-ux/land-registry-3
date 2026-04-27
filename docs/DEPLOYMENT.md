# Deployment Guide

Complete guide for deploying ArdhiLink to production.

## Prerequisites

- GitHub repository
- Neon PostgreSQL database account
- Ethereum Sepolia testnet wallet with ETH
- Vercel account (for frontend)
- Render/Railway account (for backend)

---

## 1. Database Setup (Neon)

### Step 1: Create Database

1. Go to [neon.tech](https://neon.tech)
2. Sign up or log in
3. Click "Create Project"
4. Select region closest to your users
5. Copy the connection string

### Step 2: Configure Connection

Your connection string will look like:
```
postgresql://username:password@ep-xxx-xxx.aws.neon.tech/dbname?sslmode=require
```

### Step 3: Run Migrations

```bash
# Set environment variable
export DATABASE_URL="your_neon_connection_string"

# Run migrations
cd apps/api
npx prisma migrate deploy

# Seed database
npx prisma db seed
```

---

## 2. Backend Deployment (Render)

### Step 1: Create Web Service

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `ardhilink-api`
   - **Region**: Choose closest to users
   - **Root Directory**: `apps/api`
   - **Environment**: `Node`
   - **Build Command**: 
     ```bash
     npm install && npx prisma generate && npm run build
     ```
   - **Start Command**: 
     ```bash
     npm start
     ```

### Step 2: Environment Variables

Add these in Render dashboard (Environment tab):

```env
# Database
DATABASE_URL=postgresql://username:password@ep-xxx.aws.neon.tech/dbname?sslmode=require

# Authentication
JWT_SECRET=your_super_secret_key_here_change_this

# Blockchain
PRIVATE_KEY=0xYourBackendWalletPrivateKey
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

# Contract Addresses
LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6

# Node Environment
NODE_ENV=production
PORT=3001
```

### Step 3: Deploy

Click "Create Web Service" - Render will automatically deploy your app.

**Your API URL**: `https://ardhilink-api.onrender.com`

---

## 3. Frontend Deployment (Vercel)

### Step 1: Create Project

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Root Directory**: `apps/web`
   - **Framework Preset**: Vite
   - **Build Command**: `npm install && npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 2: Environment Variables

Add these in Vercel dashboard (Settings → Environment Variables):

```env
VITE_API_URL=https://ardhilink-api.onrender.com/api
VITE_LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
VITE_OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VITE_VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

### Step 3: Deploy

Click "Deploy" - Vercel will build and deploy your frontend.

**Your App URL**: `https://ardhilink.vercel.app`

---

## 4. Alternative: Railway (Backend)

Railway is an alternative to Render with similar features.

### Setup on Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add a new service:
   - **Root Directory**: `apps/api`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`
5. Add environment variables (same as Render)
6. Deploy

---

## 5. Alternative: Netlify (Frontend)

Netlify is an alternative to Vercel.

### Setup on Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - **Base directory**: `apps/web`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `apps/web/dist`
5. Add environment variables (same as Vercel)
6. Deploy

---

## 6. Post-Deployment

### Verify Deployment

1. **Test Frontend**:
   - Visit your Vercel URL
   - Try to access the homepage
   - Check browser console for errors

2. **Test Backend API**:
   ```bash
   curl https://ardhilink-api.onrender.com/api/health
   ```

3. **Test Database Connection**:
   - Try logging in with default accounts
   - Register a new user
   - Create a test parcel

### Configure CORS

Update CORS settings in `apps/api/src/index.ts` to allow your frontend domain:

```typescript
app.use(cors({
  origin: ['https://ardhilink.vercel.app', 'http://localhost:5173'],
  credentials: true
}))
```

Redeploy the backend after updating.

---

## 7. Domain Setup (Optional)

### Custom Domain for Frontend (Vercel)

1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your custom domain (e.g., `ardhilink.go.ke`)
4. Follow Vercel's DNS configuration instructions
5. Wait for DNS propagation (24-48 hours)

### Custom Domain for Backend (Render)

1. Go to your service settings in Render
2. Click "Custom Domains"
3. Add your custom domain (e.g., `api.ardhilink.go.ke`)
4. Update DNS records as instructed
5. Render will automatically provision SSL certificate

### Update Environment Variables

After setting up custom domains, update:

**Frontend** (Vercel):
```env
VITE_API_URL=https://api.ardhilink.go.ke/api
```

Redeploy both services.

---

## 8. Monitoring & Logs

### Backend Logs (Render)

1. Go to your service dashboard
2. Click "Logs" tab
3. Monitor real-time logs
4. Set up log alerts for errors

### Frontend Logs (Vercel)

1. Go to your project dashboard
2. Click "Deployments"
3. Click on a deployment
4. View "Functions" logs

### Database Monitoring (Neon)

1. Go to Neon dashboard
2. Select your project
3. View:
   - Connection count
   - Query performance
   - Storage usage
   - Compute time

---

## 9. Scaling

### Database (Neon)

- **Free tier**: 0.5 GB storage, 1 compute unit
- **Pro tier**: Autoscaling, branch management, longer history
- Upgrade via Neon dashboard

### Backend (Render)

- **Free tier**: 750 hours/month, sleeps after inactivity
- **Starter**: $7/month, no sleep, 512MB RAM
- **Standard**: $25/month, 2GB RAM, autoscaling
- Upgrade via Render dashboard

### Frontend (Vercel)

- **Hobby**: Free, unlimited bandwidth for personal projects
- **Pro**: $20/month/member, commercial use
- **Enterprise**: Custom pricing, SLA, support

---

## 10. Backup & Recovery

### Database Backups (Neon)

1. Enable automatic backups in Neon dashboard
2. Backups retained for 7 days (Free) or 30 days (Pro)
3. Create manual backup:
   ```bash
   pg_dump $DATABASE_URL > backup.sql
   ```

### Code Backups

- All code in GitHub repository
- Enable branch protection rules
- Tag releases: `git tag -a v1.0.0 -m "Release v1.0.0"`

---

## 11. Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Rotate database passwords regularly
- [ ] Keep backend wallet private key secure
- [ ] Enable CORS only for trusted domains
- [ ] Set up rate limiting
- [ ] Enable HTTPS (automatic on Vercel/Render)
- [ ] Review and minimize environment variable exposure
- [ ] Set up database connection pooling
- [ ] Enable database SSL mode
- [ ] Regular security audits

---

## 12. Troubleshooting

### Build Failures

**Issue**: Build fails on Vercel/Render

**Solution**:
- Check build logs for specific errors
- Verify package.json scripts
- Ensure all dependencies are listed
- Check Node.js version compatibility

### Database Connection Issues

**Issue**: "Can't reach database server"

**Solution**:
- Verify DATABASE_URL format
- Check Neon database is running
- Ensure `?sslmode=require` is in connection string
- Verify IP allowlist (Neon allows all by default)

### CORS Errors

**Issue**: "CORS policy blocked"

**Solution**:
- Add frontend domain to CORS config
- Redeploy backend
- Clear browser cache
- Verify API URL in frontend env variables

### Blockchain Transaction Failures

**Issue**: "Insufficient funds" or transaction reverts

**Solution**:
- Check backend wallet has Sepolia ETH
- Verify contract addresses are correct
- Check RPC URL is responding
- Review transaction gas estimates

---

## 13. CI/CD (Optional)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: cd apps/api && npm run build
      # Add deployment steps for Render

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: cd apps/web && npm run build
      # Vercel auto-deploys on push
```

---

## Support

For deployment issues:
- Check service status pages (Vercel, Render, Neon)
- Review documentation links above
- Open GitHub issue
- Contact support teams

**Estimated Deployment Time**: 30-60 minutes

**Estimated Monthly Cost**: 
- Free tier: $0
- Production: ~$50-100/month (Pro database + Standard backend + Vercel Pro)
