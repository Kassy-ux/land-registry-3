# 🏛️ ArdhiLink - Blockchain Land Registry System

A modern, secure, and transparent land registration system built on blockchain technology for Kenya. ArdhiLink digitizes land ownership records, streamlines transfers, and ensures tamper-proof verification through Ethereum smart contracts.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![React](https://img.shields.io/badge/React-19.x-blue)
![Node](https://img.shields.io/badge/Node.js-20.x-green)

## 🌟 Features

### Core Functionality
- **🔐 Blockchain-Backed Ownership**: All land parcels recorded on Ethereum Sepolia testnet
- **👥 Role-Based Access Control**: Admin, Officer, and Landowner roles with specific permissions
- **📝 Digital Land Registration**: Submit land parcels with documents and location data
- **✅ Government Approval Workflow**: Officers review and approve/reject registrations
- **🔄 Ownership Transfers**: Seamless, blockchain-verified land transfers between parties
- **🔍 Public Verification**: Anyone can verify land ownership on the blockchain
- **📊 Transfer History**: Complete audit trail of all ownership changes
- **📄 Document Management**: Upload and store land documents securely

### User Roles

#### 🔴 Admin
- Create officer accounts
- Manage all users
- System-wide oversight
- Access to all features

#### 🟢 Government Officers
- Review pending registrations
- Approve/reject land parcels
- View all system parcels
- Access transfer history
- Verify blockchain records

#### 🔵 Landowners
- Register new land parcels
- Initiate ownership transfers
- View owned properties
- Access personal transfer history
- Search and verify records

#### 🟡 Public Users
- Verify land ownership (approved parcels only)
- View blockchain records
- No login required for verification

## 🏗️ Architecture

### Tech Stack

**Frontend (apps/web)**
- React 19.2.5 with TypeScript
- Vite 8.0.10 (build tool)
- TailwindCSS (styling)
- React Router 7.2.0 (routing)
- Lucide React (icons)
- Sonner (toast notifications)
- Date-fns (date formatting)

**Backend (apps/api)**
- Node.js with Express 5.2.1
- TypeScript 6.0.3
- Prisma ORM 7.8.0
- PostgreSQL (Neon hosted)
- JWT authentication
- Ethers.js 6.16.0 (blockchain)

**Blockchain (contracts)**
- Solidity 0.8.24
- Hardhat development environment
- Deployed on Ethereum Sepolia Testnet
- TypeChain for type-safe contracts

### Smart Contracts

1. **LandRegistry.sol** - Core parcel registration
2. **Ownership.sol** - Ownership management and transfers
3. **Verification.sol** - Public verification system

**Contract Addresses (Sepolia)**
```
LandRegistry:  0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
Ownership:     0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
Verification:  0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

### Architecture Diagram

```
┌─────────────────┐
│   React Web     │
│   (Frontend)    │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐      ┌──────────────┐
│  Express API    │◄────►│  PostgreSQL  │
│   (Backend)     │      │   (Neon)     │
└────────┬────────┘      └──────────────┘
         │ Ethers.js
         ▼
┌─────────────────┐
│  Smart Contracts│
│  (Sepolia)      │
└─────────────────┘
```

## 🚀 Getting Started

**New to the project?** See [QUICK_START.md](QUICK_START.md) for a beginner-friendly 5-minute setup guide.

### Prerequisites

- Node.js 20.x or higher
- pnpm 9.x or higher
- PostgreSQL database (or Neon account)
- Ethereum wallet with Sepolia testnet ETH

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Kassy-ux/land-registry-v2.git
cd land-registry-v2
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and configure:

```env
# Database
DATABASE_URL=postgresql://user:password@host/database

# Authentication
JWT_SECRET=your_secure_secret_key

# Blockchain
PRIVATE_KEY=0xYourBackendWalletPrivateKey
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

# Contract Addresses
LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6

# Frontend (apps/web/.env.local)
VITE_API_URL=http://localhost:3001/api
VITE_LAND_REGISTRY_ADDRESS=0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
VITE_OWNERSHIP_ADDRESS=0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
VITE_VERIFICATION_ADDRESS=0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

4. **Set up the database**
```bash
cd apps/api
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```

5. **Start development servers**

From the root directory:
```bash
pnpm dev
```

Or start individually:
```bash
# Backend (port 3001)
pnpm dev:api

# Frontend (port 5173)
pnpm dev:web
```

6. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api

### Default Accounts

After seeding, you can log in with:

**Admin Account**
```
Email: admin@lands.go.ke
Password: admin123
```

**Officer Account**
```
Email: officer@lands.go.ke
Password: officer123
```

**Landowner Account**
```
Email: landowner@lands.go.ke
Password: owner123
```

## 📁 Project Structure

```
land-registry-v2/
├── apps/
│   ├── api/                    # Backend API
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Database schema
│   │   │   ├── seed.ts         # Database seeding
│   │   │   └── migrations/     # Database migrations
│   │   └── src/
│   │       ├── index.ts        # Entry point
│   │       ├── controllers/    # Route handlers
│   │       ├── middleware/     # Auth & authorization
│   │       ├── routes/         # API routes
│   │       ├── services/       # Business logic
│   │       ├── abis/           # Contract ABIs
│   │       └── types/          # TypeScript types
│   │
│   └── web/                    # Frontend React app
│       ├── public/             # Static assets
│       └── src/
│           ├── main.tsx        # Entry point
│           ├── App.tsx         # Root component
│           ├── pages/          # Page components
│           ├── components/     # Reusable components
│           ├── context/        # React context
│           ├── services/       # API client
│           └── abis/           # Contract ABIs
│
├── contracts/                  # Smart contracts
│   ├── contracts/              # Solidity files
│   ├── scripts/                # Deployment scripts
│   ├── typechain-types/        # Generated types
│   ├── artifacts/              # Compiled contracts
│   └── hardhat.config.ts       # Hardhat config
│
├── docs/                       # Documentation
│   ├── API.md                  # API documentation
│   ├── DEPLOYMENT.md           # Deployment guide
│   ├── CONTRACTS.md            # Smart contracts docs
│   └── DEVELOPMENT.md          # Development guide
│
├── .env.example                # Environment template
├── package.json                # Root package.json
├── pnpm-workspace.yaml         # Workspace config
├── LICENSE                     # MIT License
└── README.md                   # This file
```

## 📚 Documentation

For detailed information, see the `/docs` folder:

- **[API.md](docs/API.md)** - Complete API endpoint documentation
- **[DEPLOYMENT.md](docs/DEPLOYMENT.md)** - Production deployment guide
- **[CONTRACTS.md](docs/CONTRACTS.md)** - Smart contract documentation
- **[DEVELOPMENT.md](docs/DEVELOPMENT.md)** - Development setup and workflows

## 🔌 API Endpoints

See [docs/API.md](docs/API.md) for complete API documentation.

### Quick Reference

**Authentication**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

**Land Parcels**
- `GET /api/parcels` - Get user's parcels
- `POST /api/parcels` - Register new parcel
- `PATCH /api/parcels/:id/approve` - Approve parcel (officers)

**Transfers**
- `POST /api/transfers/initiate` - Initiate transfer
- `GET /api/transfers/history` - Get transfer history

**Verification** (Public)
- `GET /api/verify/:parcelId` - Verify parcel ownership

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Role-Based Access Control**: Granular permissions
- **Password Hashing**: bcrypt with salt rounds
- **SQL Injection Protection**: Prisma ORM parameterization
- **CORS Configuration**: Controlled cross-origin access
- **Input Validation**: Server-side validation
- **Private Key Security**: Backend wallet management
- **Public Data Filtering**: Approved parcels only for public

## 🌐 Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for complete deployment instructions.

### Quick Deploy

**Backend** (Render/Railway):
- Root directory: `apps/api`
- Build: `npm install && npx prisma generate && npm run build`
- Start: `npm start`

**Frontend** (Vercel/Netlify):
- Root directory: `apps/web`
- Build: `npm install && npm run build`
- Output: `dist`

**Database** (Neon):
- Create PostgreSQL database
- Run migrations: `npx prisma migrate deploy`

## 🧪 Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for complete development guide.

### Quick Start

```bash
# Install dependencies
pnpm install

# Start all services
pnpm dev

# Backend only
pnpm dev:api

# Frontend only
pnpm dev:web
```

### Database Management

```bash
cd apps/api

# Run migrations
npx prisma migrate deploy

# Open Prisma Studio
npx prisma studio

# Seed database
npx prisma db seed
```

### Smart Contracts

See [docs/CONTRACTS.md](docs/CONTRACTS.md) for complete contract documentation.

```bash
cd contracts

# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Deploy to Sepolia
npx hardhat run scripts/deploy.ts --network sepolia
```

## 📊 Database Schema

### Key Models

**User**
- id, name, email, password, role, walletAddress
- Roles: admin, officer, landowner

**LandParcel**
- id, titleNumber, location, size, status
- Status: pending, approved, rejected

**Ownership**
- userId, landId, ownershipDate
- Tracks current and historical ownership

**Transaction**
- id, landId, sellerId, buyerId, status, txHash
- Records all ownership transfers

**Document**
- id, landId, name, ipfsHash, documentType
- Stores uploaded documents

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Ethereum Foundation** - For blockchain infrastructure
- **Neon** - PostgreSQL hosting
- **Hardhat** - Smart contract development
- **Prisma** - Database ORM
- **React Team** - Frontend framework

## 📞 Support

For support, email support@ardhilink.go.ke or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Mobile application (React Native)
- [ ] Multi-language support (Swahili, English)
- [ ] Document verification with QR codes
- [ ] Integration with Kenya's national ID system
- [ ] Mainnet deployment
- [ ] Payment integration for transfer fees
- [ ] Advanced analytics dashboard
- [ ] Email notifications for status changes
- [ ] SMS alerts for critical updates
- [ ] Dispute resolution system

---

**Built with ❤️ for Kenya's land administration modernization**
