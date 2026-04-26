# Land Registry Monorepo

This repository is a monorepo for a blockchain-based land registry system. It is structured to facilitate the development of multiple applications and shared libraries within a single codebase.

## Project Structure

- **apps/**: Contains the applications for the project.
  - **web/**: Web application for the land registry system.
  - **api/**: Backend API server with Express and Prisma.

- **contracts/**: Smart contracts for the land registry system (Solidity + Hardhat).

## Configuration Files

- **pnpm-workspace.yaml**: Defines the workspace configuration for pnpm, specifying `apps/*` and `contracts`.

- **package.json**: The configuration file for the monorepo, marked as private, and includes scripts for development and building the applications.

- **.gitignore**: Specifies files and directories to be ignored by Git, including `node_modules`, `dist`, `.env`, `artifacts`, `cache`, and `typechain-types`.

- **.env.example**: A template for environment variables. Copy this to `.env` and fill in your values.

## Getting Started

1. Copy `.env.example` to `.env` and fill in your configuration
2. Install dependencies: `pnpm install`
3. Run development servers: `pnpm dev`
4. Or run individually:
   - API: `pnpm dev:api`
   - Web: `pnpm dev:web`

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.