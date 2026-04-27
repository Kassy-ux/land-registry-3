# Quick Start Guide

Get ArdhiLink running on your local machine in 5 minutes!

## Prerequisites Check

Before starting, make sure you have:

- [ ] **Node.js** 20 or higher ([Download here](https://nodejs.org/))
- [ ] **Git** ([Download here](https://git-scm.com/downloads))
- [ ] **VS Code** (recommended) ([Download here](https://code.visualstudio.com/))

### Check Your Versions

Open a terminal and run:

```bash
node --version   # Should show v20.x.x or higher
npm --version    # Should show 10.x.x or higher
git --version    # Should show 2.x.x or higher
```

---

## Step 1: Get the Code

```bash
# Clone the repository
git clone https://github.com/Kassy-ux/land-registry-v2.git

# Go into the project folder
cd land-registry-v2
```

---

## Step 2: Install pnpm

pnpm is a faster package manager than npm:

```bash
npm install -g pnpm
```

Verify installation:
```bash
pnpm --version   # Should show 9.x.x or higher
```

---

## Step 3: Install Dependencies

This installs all the required packages:

```bash
pnpm install
```

**This may take 2-3 minutes**. You'll see progress messages.

---

## Step 4: Set Up Database

### Option A: Use Neon (Cloud - Recommended)

1. Go to [neon.tech](https://neon.tech)
2. Sign up with GitHub (it's free!)
3. Click "Create Project"
4. Name it "land-registry"
5. Copy the connection string (looks like `postgresql://...`)

### Option B: Use Local PostgreSQL

If you have PostgreSQL installed locally:

```bash
# Create database
createdb land_registry
```

Your connection string will be:
```
postgresql://postgres:your_password@localhost:5432/land_registry
```

---

## Step 5: Configure Environment

### Backend Configuration

1. Create file `apps/api/.env`:

```bash
# Windows
cd apps\api
copy NUL .env

# Mac/Linux
cd apps/api
touch .env
```

2. Open `apps/api/.env` in a text editor and paste:

```env
DATABASE_URL=your_neon_connection_string_here

JWT_SECRET=my_super_secret_key_change_this

PRIVATE_KEY=0x7655cff0b6e766fc4c8a028ee89e1bd4d1d97d66383af12b011e27f4693af669

SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6

PORT=3001
NODE_ENV=development
```

**Replace** `your_neon_connection_string_here` with your actual database URL.

### Frontend Configuration

1. Create file `apps/web/.env.local`:

```bash
# Windows
cd ..\web
copy NUL .env.local

# Mac/Linux
cd ../web
touch .env.local
```

2. Open `apps/web/.env.local` and paste:

```env
VITE_API_URL=http://localhost:3001/api
VITE_LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
VITE_OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VITE_VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

---

## Step 6: Set Up Database Tables

Return to the project root:

```bash
# Windows
cd ..\..

# Mac/Linux
cd ../..
```

Now run database setup:

```bash
cd apps/api
npx prisma migrate deploy
npx prisma db seed
```

You should see:
- "Migration applied successfully"
- "Seeding complete! 3 users and 100 land parcels created"

---

## Step 7: Start the Application

Go back to root folder:

```bash
# Windows
cd ..\..

# Mac/Linux
cd ../..
```

Start both backend and frontend:

```bash
pnpm dev
```

**Wait for these messages**:
```
API server running on port 3001
VITE ready in XX ms
Local: http://localhost:5173
```

---

## Step 8: Open the Application

1. Open your browser
2. Go to: [http://localhost:5173](http://localhost:5173)
3. You should see the ArdhiLink login page!

---

## Step 9: Log In

Try these test accounts:

### Admin Account
- Email: `admin@lands.go.ke`
- Password: `admin123`

### Officer Account
- Email: `officer@lands.go.ke`
- Password: `officer123`

### Landowner Account
- Email: `landowner@lands.go.ke`
- Password: `owner123`

---

## Troubleshooting

### "Port 3001 is already in use"

Someone else is using that port. Kill it:

**Windows**:
```bash
npx kill-port 3001
```

**Mac/Linux**:
```bash
lsof -ti:3001 | xargs kill -9
```

Then run `pnpm dev` again.

### "Database connection failed"

Check your `DATABASE_URL` in `apps/api/.env`:
- Is it correct?
- Did you copy the full connection string?
- Does it end with `?sslmode=require` (for Neon)?

### "Module not found"

Delete and reinstall:

```bash
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### "Prisma Client not generated"

```bash
cd apps/api
npx prisma generate
cd ../..
pnpm dev
```

### Still Having Issues?

1. Check [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for detailed setup
2. Open an issue on GitHub
3. Make sure all prerequisites are installed

---

## What's Next?

### Explore the Application

1. **As Admin**: Create new officers
2. **As Officer**: Approve pending land parcels
3. **As Landowner**: Register new land, initiate transfers
4. **Public**: Try verification at [http://localhost:5173/verify](http://localhost:5173/verify)

### Learn More

- **API Documentation**: [docs/API.md](docs/API.md)
- **Development Guide**: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- **Smart Contracts**: [docs/CONTRACTS.md](docs/CONTRACTS.md)
- **Deploy to Production**: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

### Make Changes

1. Backend code is in `apps/api/src/`
2. Frontend code is in `apps/web/src/`
3. Smart contracts in `contracts/contracts/`

See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute!

---

## Common Commands

```bash
# Start everything
pnpm dev

# Start backend only
pnpm dev:api

# Start frontend only
pnpm dev:web

# View database in browser
cd apps/api
npx prisma studio

# Stop all servers
# Press Ctrl+C in the terminal
```

---

## Getting Help

- **Documentation**: Check the `/docs` folder
- **Issues**: [GitHub Issues](https://github.com/Kassy-ux/land-registry-v2/issues)
- **Email**: support@ardhilink.go.ke

---

## Summary Checklist

- [x] Install Node.js, Git, pnpm
- [x] Clone repository
- [x] Install dependencies (`pnpm install`)
- [x] Create Neon database
- [x] Configure `.env` files
- [x] Run migrations and seed
- [x] Start application (`pnpm dev`)
- [x] Open browser to localhost:5173
- [x] Log in with test accounts

---

**Congratulations! You're now running ArdhiLink locally! 🎉**

Explore the application, make changes, and see how blockchain-based land registration works!
