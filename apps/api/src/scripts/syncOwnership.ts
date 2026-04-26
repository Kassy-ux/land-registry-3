import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { ethers } from 'ethers'
import * as dotenv from 'dotenv'
import OwnershipABI from '../abis/Ownership.json'

dotenv.config()

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function syncOwnership() {
  try {
    console.log('🔄 Syncing database ownership to blockchain...\n')

    // Setup blockchain connection
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL)
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider)
    const ownershipContract = new ethers.Contract(
      process.env.OWNERSHIP_ADDRESS!,
      OwnershipABI.abi,
      wallet
    )

    // Get all land parcels with their current owners
    const ownerships = await prisma.ownership.findMany({
      include: {
        land: true,
        user: true,
      },
    })

    console.log(`Found ${ownerships.length} ownership records in database\n`)

    for (const ownership of ownerships) {
      const landId = ownership.landId
      const ownerWallet = ownership.user.walletAddress

      if (!ownerWallet) {
        console.log(`⚠️  Skipping Land ID ${landId}: Owner has no wallet address`)
        continue
      }

      // Check current owner on blockchain
      const currentOwnerOnChain = await ownershipContract.currentOwner(landId)
      
      if (currentOwnerOnChain === ethers.ZeroAddress) {
        console.log(`📝 Land ID ${landId} (${ownership.land.titleNumber}):`)
        console.log(`   Database owner: ${ownership.user.name} (${ownerWallet})`)
        console.log(`   Blockchain owner: Not set (0x000...)`)
        console.log(`   ➡️  Setting initial owner on blockchain...`)

        try {
          const tx = await ownershipContract.setInitialOwner(landId, ownerWallet)
          console.log(`   ⏳ Transaction sent: ${tx.hash}`)
          await tx.wait()
          console.log(`   ✅ Successfully set owner on blockchain!\n`)
        } catch (err: any) {
          console.error(`   ❌ Failed: ${err.message}\n`)
        }
      } else if (currentOwnerOnChain.toLowerCase() === ownerWallet.toLowerCase()) {
        console.log(`✅ Land ID ${landId}: Already synced (${ownerWallet})`)
      } else {
        console.log(`⚠️  Land ID ${landId}: Mismatch!`)
        console.log(`   Database: ${ownerWallet}`)
        console.log(`   Blockchain: ${currentOwnerOnChain}`)
      }
    }

    console.log('\n✅ Sync complete!')
  } catch (error) {
    console.error('❌ Sync failed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

syncOwnership()
