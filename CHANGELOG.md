# Changelog

All notable changes to ArdhiLink will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned Features
- Mobile application (React Native)
- Multi-language support (Swahili, English)
- Document verification with QR codes
- Integration with Kenya's national ID system
- Email and SMS notifications
- Advanced analytics dashboard
- Payment integration for fees
- Dispute resolution system

---

## [1.0.0] - 2025-01-16

### Added
- Initial release of ArdhiLink Land Registry System
- Complete blockchain-based land registration system
- Backend API with Express and Prisma
- React frontend with Vite
- Three Solidity smart contracts (LandRegistry, Ownership, Verification)
- Role-based access control (Admin, Officer, Landowner)
- Backend-managed blockchain transactions
- User authentication with JWT
- Land parcel registration and approval workflow
- Ownership transfer system with blockchain verification
- Transfer history with role-based filtering
- Public verification system (approved parcels only)
- Document upload and management
- Officer dashboard with statistics
- Admin user management panel
- PostgreSQL database with Prisma ORM
- Deployment on Ethereum Sepolia testnet
- Comprehensive documentation

### Features by Role

#### Admin
- Create officer accounts
- Manage all users (view, edit, delete)
- System-wide oversight
- Access to all features

#### Government Officers
- Review pending land registrations
- Approve or reject parcels
- View all system parcels
- Access transfer history
- Verify blockchain records
- Dashboard with statistics

#### Landowners
- Register new land parcels
- Initiate ownership transfers
- View owned properties
- Access personal transfer history
- Search and verify records
- Track registration status

#### Public Users
- Verify land ownership (approved parcels only)
- View blockchain records
- No login required for verification

### Technical Details

#### Backend
- Express.js 5.2.1 server
- TypeScript 6.0.3
- Prisma ORM 7.8.0 with PostgreSQL
- JWT authentication
- RESTful API design
- Backend wallet for gas fees
- Ethers.js 6.16.0 for blockchain

#### Frontend
- React 19.2.5
- Vite 8.0.10 build tool
- TypeScript support
- TailwindCSS styling
- React Router 7.2.0
- Sonner toast notifications
- Date-fns for formatting
- Context API for state

#### Smart Contracts
- Solidity 0.8.24
- Hardhat development environment
- TypeChain type generation
- Deployed on Sepolia testnet
- Event emission for tracking
- Access control mechanisms

### Security
- Password hashing with bcrypt
- JWT token authentication
- Role-based authorization
- Private key security
- SQL injection protection
- CORS configuration
- Input validation
- Public data filtering

### Documentation
- Comprehensive README.md
- API documentation (docs/API.md)
- Deployment guide (docs/DEPLOYMENT.md)
- Smart contracts guide (docs/CONTRACTS.md)
- Development guide (docs/DEVELOPMENT.md)
- Contributing guidelines (CONTRIBUTING.md)
- MIT License

### Database Schema
- User model (authentication and profiles)
- LandParcel model (land records)
- Ownership model (current and historical)
- Transaction model (transfer records)
- Document model (file management)

### API Endpoints
- Authentication (register, login, profile)
- Admin (user management, officer creation)
- Land parcels (CRUD, approval workflow)
- Transfers (initiate, history)
- Documents (upload, retrieve)
- Verification (public endpoint)

### Deployment Support
- Neon PostgreSQL hosting
- Vercel frontend deployment
- Render backend deployment
- Alternative platforms (Railway, Netlify)
- Environment configuration
- CI/CD ready

---

## Version History

### Version Numbering

- **Major version** (1.x.x): Breaking changes, major new features
- **Minor version** (x.1.x): New features, backward compatible
- **Patch version** (x.x.1): Bug fixes, minor improvements

### Release Tags

Each release is tagged in Git:
```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

---

## Migration Guide

### From Pre-Release to v1.0.0

This is the initial stable release. No migration needed.

---

## Deprecation Notices

None at this time.

---

## Known Issues

### Current Limitations
- Testnet only (Sepolia) - not yet on mainnet
- No email notifications
- No SMS alerts
- Single language (English)
- No mobile app
- Document size limits (IPFS dependent)

### Workarounds
- Use Sepolia faucet for test ETH
- Manual notification processes
- Desktop browser required for full experience

---

## Upgrade Instructions

### Backend Updates

```bash
cd apps/api
npm install
npx prisma migrate deploy
npx prisma generate
npm run build
npm start
```

### Frontend Updates

```bash
cd apps/web
npm install
npm run build
```

### Database Migrations

```bash
cd apps/api
npx prisma migrate deploy
```

### Smart Contract Updates

Contracts are immutable once deployed. New versions require:
1. Deploy new contracts
2. Update contract addresses in environment variables
3. Update ABIs in both backend and frontend
4. Redeploy backend and frontend

---

## Support

For issues, questions, or feature requests:
- Open a GitHub issue
- Check documentation in `/docs`
- Email: support@ardhilink.go.ke

---

## Contributors

### Core Team
- **Lead Developer**: Kassy-ux
- **Project Management**: ArdhiLink Team
- **Documentation**: ArdhiLink Team

### Community Contributors
- Your name could be here! See [CONTRIBUTING.md](CONTRIBUTING.md)

---

## Acknowledgments

- Ethereum Foundation for blockchain infrastructure
- Neon for PostgreSQL hosting
- OpenZeppelin for smart contract patterns
- Prisma for database ORM
- React and Vite teams
- All open-source contributors

---

[Unreleased]: https://github.com/Kassy-ux/land-registry-v2/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Kassy-ux/land-registry-v2/releases/tag/v1.0.0
