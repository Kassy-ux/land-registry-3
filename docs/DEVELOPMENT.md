# Development Guide

Complete guide for setting up and developing ArdhiLink.

## Prerequisites

- **Node.js**: 20.x or higher
- **pnpm**: 9.x or higher (faster than npm)
- **Git**: For version control
- **VS Code**: Recommended IDE
- **PostgreSQL**: Database (local or Neon)
- **Metamask** (optional): For blockchain testing

---

## Initial Setup

### 1. Clone Repository

```bash
git clone https://github.com/Kassy-ux/land-registry-v2.git
cd land-registry-v2
```

### 2. Install pnpm

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

### 3. Install Dependencies

```bash
pnpm install
```

This installs dependencies for all workspaces (root, api, web, contracts).

### 4. Environment Configuration

Create `.env` files:

**Root `.env`** (for contracts):
```bash
cp .env.example .env
```

**API `.env`** (`apps/api/.env`):
```env
DATABASE_URL=postgresql://user:password@localhost:5432/land_registry
JWT_SECRET=your_secret_key_here
PRIVATE_KEY=0xYourWalletPrivateKey
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
PORT=3001
```

**Web `.env.local`** (`apps/web/.env.local`):
```env
VITE_API_URL=http://localhost:3001/api
VITE_LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
VITE_OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VITE_VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

### 5. Database Setup

**Option A: Local PostgreSQL**

```bash
# Create database
createdb land_registry

# Run migrations
cd apps/api
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```

**Option B: Neon (Cloud)**

1. Create account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string to `DATABASE_URL`
4. Run migrations (same commands as above)

---

## Development Workflow

### Start All Services

From root directory:

```bash
pnpm dev
```

This starts:
- Backend API on `http://localhost:3001`
- Frontend on `http://localhost:5173`

### Start Individual Services

```bash
# Backend only
pnpm dev:api

# Frontend only
pnpm dev:web

# Contracts development
cd contracts
npx hardhat node
```

---

## Project Structure

### Backend (`apps/api`)

```
apps/api/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Seed data
│   └── migrations/            # Database migrations
├── src/
│   ├── index.ts               # Express app entry
│   ├── controllers/           # Route handlers
│   │   ├── authController.ts
│   │   ├── parcelController.ts
│   │   ├── transferController.ts
│   │   └── ...
│   ├── middleware/            # Express middleware
│   │   ├── requireAuth.ts
│   │   ├── requireAdmin.ts
│   │   └── requireOfficer.ts
│   ├── routes/                # API routes
│   │   ├── auth.ts
│   │   ├── parcels.ts
│   │   └── ...
│   ├── services/              # Business logic
│   │   ├── blockchainService.ts
│   │   ├── pinataService.ts
│   │   └── prismaService.ts
│   ├── abis/                  # Contract ABIs
│   └── types/                 # TypeScript types
├── package.json
└── tsconfig.json
```

### Frontend (`apps/web`)

```
apps/web/
├── public/                    # Static assets
├── src/
│   ├── main.tsx              # Entry point
│   ├── App.tsx               # Root component
│   ├── pages/                # Page components
│   │   ├── Login.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── OfficerDashboard.tsx
│   │   ├── LandownerDashboard.tsx
│   │   └── ...
│   ├── components/           # Reusable components
│   │   ├── DashboardLayout.tsx
│   │   └── ...
│   ├── context/              # React context
│   │   └── AuthContext.tsx
│   ├── services/             # API client
│   │   └── api.ts
│   ├── abis/                 # Contract ABIs
│   └── types/                # TypeScript types
├── package.json
├── vite.config.ts
└── tsconfig.json
```

### Contracts (`contracts`)

```
contracts/
├── contracts/                # Solidity contracts
│   ├── LandRegistry.sol
│   ├── Ownership.sol
│   └── Verification.sol
├── scripts/                  # Deployment scripts
│   └── deploy.ts
├── test/                     # Contract tests
├── typechain-types/          # Generated TypeScript types
├── artifacts/                # Compiled contracts
├── hardhat.config.ts
└── package.json
```

---

## Common Tasks

### Database Operations

```bash
# Create new migration
cd apps/api
npx prisma migrate dev --name add_new_field

# Apply migrations
npx prisma migrate deploy

# Reset database (CAUTION: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio

# Seed database
npx prisma db seed

# Generate Prisma Client (after schema changes)
npx prisma generate
```

### Adding a New API Endpoint

1. **Create controller** (`apps/api/src/controllers/newController.ts`):

```typescript
import { Request, Response } from 'express'
import { prisma } from '../services/prismaService'

export async function getNewData(req: Request, res: Response) {
  try {
    const data = await prisma.yourModel.findMany()
    res.json(data)
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({ error: 'Failed to fetch data' })
  }
}
```

2. **Create route** (`apps/api/src/routes/newRoute.ts`):

```typescript
import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth'
import { getNewData } from '../controllers/newController'

const router = Router()

router.get('/', requireAuth, getNewData)

export default router
```

3. **Register route** (`apps/api/src/index.ts`):

```typescript
import newRoutes from './routes/newRoute'

app.use('/api/new', newRoutes)
```

### Adding a New Frontend Page

1. **Create page** (`apps/web/src/pages/NewPage.tsx`):

```tsx
export function NewPage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">New Page</h1>
      {/* Your content */}
    </div>
  )
}
```

2. **Add route** (`apps/web/src/App.tsx`):

```tsx
import { NewPage } from './pages/NewPage'

function App() {
  return (
    <Routes>
      {/* ... existing routes ... */}
      <Route path="/new" element={<NewPage />} />
    </Routes>
  )
}
```

### Working with Smart Contracts

```bash
# Compile contracts
cd contracts
npx hardhat compile

# Run tests
npx hardhat test

# Deploy to local network
npx hardhat node
npx hardhat run scripts/deploy.ts --network localhost

# Deploy to Sepolia
npx hardhat run scripts/deploy.ts --network sepolia

# Verify contract on Etherscan
npx hardhat verify --network sepolia CONTRACT_ADDRESS
```

---

## Code Style

### TypeScript

- Use TypeScript for all new code
- Define interfaces for data structures
- Avoid `any` type
- Use async/await instead of callbacks

### Naming Conventions

- **Variables/Functions**: camelCase (`getUserData`)
- **Components**: PascalCase (`UserProfile`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRIES`)
- **Files**: kebab-case (`user-profile.tsx`)

### React Components

```tsx
// Use function components with TypeScript
interface Props {
  title: string
  onClick: () => void
}

export function MyComponent({ title, onClick }: Props) {
  return (
    <button onClick={onClick}>
      {title}
    </button>
  )
}
```

### API Controllers

```typescript
// Always handle errors
export async function myController(req: Request, res: Response) {
  try {
    // Controller logic
    const result = await someOperation()
    res.json(result)
  } catch (error) {
    console.error('Error in myController:', error)
    res.status(500).json({ error: 'Operation failed' })
  }
}
```

---

## Testing

### Backend Tests

Create tests in `apps/api/src/__tests__`:

```typescript
import request from 'supertest'
import app from '../index'

describe('Auth API', () => {
  it('should login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      })
    
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('token')
  })
})
```

Run tests:
```bash
cd apps/api
npm test
```

### Contract Tests

Tests in `contracts/test/`:

```typescript
import { expect } from 'chai'
import { ethers } from 'hardhat'

describe('LandRegistry', () => {
  it('should register land', async () => {
    const [owner, addr1] = await ethers.getSigners()
    const LandRegistry = await ethers.getContractFactory('LandRegistry')
    const registry = await LandRegistry.deploy()
    
    await registry.registerLand('LR/001', addr1.address)
    const details = await registry.getLandDetails('LR/001')
    
    expect(details.exists).to.be.true
  })
})
```

Run tests:
```bash
cd contracts
npx hardhat test
```

---

## Debugging

### Backend Debugging

Add `console.log` or use VS Code debugger:

**`.vscode/launch.json`**:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "program": "${workspaceFolder}/apps/api/src/index.ts",
      "preLaunchTask": "npm: build",
      "outFiles": ["${workspaceFolder}/apps/api/dist/**/*.js"]
    }
  ]
}
```

### Frontend Debugging

- Use React DevTools browser extension
- Use browser console (`console.log`)
- Use VS Code debugger with Chrome

### Database Debugging

```bash
# View queries in console
cd apps/api
npx prisma studio

# Check connection
npx prisma db pull
```

---

## Git Workflow

### Branch Strategy

- `main`: Production-ready code
- `develop`: Development branch
- `feature/xyz`: New features
- `bugfix/xyz`: Bug fixes

### Commit Messages

Follow conventional commits:

```bash
feat: add transfer history page
fix: resolve date formatting issue
docs: update API documentation
refactor: simplify auth middleware
test: add parcel controller tests
```

### Example Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request on GitHub
```

---

## Performance Optimization

### Backend

- Use database indexes
- Implement caching (Redis)
- Optimize Prisma queries
- Use connection pooling

### Frontend

- Code splitting with React.lazy()
- Memoize expensive computations
- Optimize images
- Use virtual scrolling for long lists

### Blockchain

- Batch transactions when possible
- Estimate gas before sending
- Use events for listening instead of polling

---

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3001 (backend)
npx kill-port 3001

# Kill process on port 5173 (frontend)
npx kill-port 5173
```

### Prisma Client Out of Sync

```bash
cd apps/api
npx prisma generate
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### Blockchain Connection Failed

- Check `SEPOLIA_RPC_URL` is correct
- Verify wallet has Sepolia ETH
- Try alternative RPC: `https://rpc.sepolia.org`

---

## VS Code Extensions

Recommended extensions:

- **ESLint**: Linting
- **Prettier**: Code formatting
- **Prisma**: Schema syntax highlighting
- **Solidity**: Smart contract development
- **TypeScript Vue Plugin**: Better TS support
- **Error Lens**: Inline error display
- **GitLens**: Git superpowers

---

## Resources

### Documentation
- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [Prisma](https://www.prisma.io/docs)
- [Ethers.js](https://docs.ethers.org/)
- [TailwindCSS](https://tailwindcss.com/docs)

### Learning
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Solidity by Example](https://solidity-by-example.org/)
- [React Tutorial](https://react.dev/learn)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

### Tools
- [Prisma Studio](https://www.prisma.io/studio)
- [Hardhat](https://hardhat.org/)
- [Postman](https://www.postman.com/) - API testing
- [TablePlus](https://tableplus.com/) - Database GUI

---

## Getting Help

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Check `/docs` folder
- **Community**: Join discussions on GitHub
- **Support**: Email support@ardhilink.go.ke

Happy coding!
