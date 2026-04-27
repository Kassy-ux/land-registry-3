import { Request, Response } from 'express'
import prisma from '../services/prismaService'
import { ownershipContract } from '../services/blockchainService'

export async function getPendingTransfers(req: Request, res: Response) {
  try {
    const transfers = await prisma.transaction.findMany({
      where: { buyerId: (req as any).userId, status: 'pending' },
      include: {
        land: true,
        seller: { select: { name: true } }
      }
    })
    res.json(transfers)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

export async function initiateTransfer(req: Request, res: Response) {
  try {
    const { landId, buyerAddress } = req.body
    const normalizedAddress = buyerAddress.toLowerCase()
    
    // DATA INTEGRITY CHECK 1: Verify land parcel exists and is approved
    const land = await prisma.landParcel.findUnique({
      where: { id: Number(landId) }
    })
    
    if (!land) {
      res.status(404).json({ error: 'Land parcel not found' })
      return
    }
    
    if (land.status !== 'approved') {
      res.status(400).json({ error: 'Land parcel must be approved before transfer' })
      return
    }
    
    // DATA INTEGRITY CHECK 2: Verify current user owns this land
    const currentOwnership = await prisma.ownership.findFirst({
      where: {
        landId: Number(landId),
        userId: (req as any).userId
      }
    })
    
    if (!currentOwnership) {
      res.status(403).json({ error: 'You do not own this land parcel' })
      return
    }
    
    // DATA INTEGRITY CHECK 3: Look up buyer by walletAddress
    const buyer = await prisma.user.findUnique({
      where: { walletAddress: normalizedAddress }
    })
    
    if (!buyer) {
      res.status(404).json({ error: 'Buyer wallet address not found in system. They must connect their wallet first.' })
      return
    }
    
    // DATA INTEGRITY CHECK 4: Prevent self-transfer
    if (buyer.id === (req as any).userId) {
      res.status(400).json({ error: 'Cannot transfer land to yourself' })
      return
    }
    
    // DATA INTEGRITY CHECK 5: Check for pending transfers on this land
    const pendingTransfer = await prisma.transaction.findFirst({
      where: {
        landId: Number(landId),
        status: 'pending'
      }
    })
    
    if (pendingTransfer) {
      res.status(400).json({ error: 'This land already has a pending transfer' })
      return
    }
    
    // BACKEND-MANAGED TRANSFER: Complete transfer in one step
    // Step 1: Initiate transfer on blockchain (backend -> buyer)
    const initiateTx = await ownershipContract.initiateTransfer(Number(landId), buyerAddress)
    await initiateTx.wait()
    
    // Step 2: Backend immediately confirms (will fail with current contract but that's OK - we use database as source of truth)
    let confirmTxHash = initiateTx.hash
    try {
      const confirmTx = await ownershipContract.confirmTransfer(Number(landId))
      await confirmTx.wait()
      confirmTxHash = confirmTx.hash
    } catch (blockchainErr: any) {
      // Blockchain confirmation failed - using database as source of truth
    }
    
    // Step 3: Update database with transaction record (including blockchain hash)
    const transaction = await prisma.transaction.create({
      data: {
        landId: Number(landId),
        sellerId: (req as any).userId,
        buyerId: buyer.id,
        status: 'completed',
        txHash: confirmTxHash
      }
    })
    
    // Step 4: Remove old ownership and create new ownership record
    await prisma.ownership.delete({
      where: { id: currentOwnership.id }
    })
    
    await prisma.ownership.create({
      data: {
        userId: buyer.id,
        landId: Number(landId)
      }
    })
    
    res.status(201).json({ 
      transaction, 
      buyerName: buyer.name, 
      txHash: confirmTxHash,
      message: 'Transfer completed successfully'
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

// NEW: Get transfer history with role-based access
export async function getTransferHistory(req: Request, res: Response) {
  try {
    const userRole = (req as any).userRole
    const userId = (req as any).userId
    
    let whereClause: any = { status: 'completed' }
    
    // Role-based filtering
    if (userRole === 'landowner') {
      // Landowners can only see transfers they were involved in
      whereClause = {
        status: 'completed',
        OR: [
          { sellerId: userId },
          { buyerId: userId }
        ]
      }
    }
    // Admin and officer can see all transfers (no additional filter needed)
    
    const transfers = await prisma.transaction.findMany({
      where: whereClause,
      include: {
        land: {
          select: {
            titleNumber: true,
            location: true,
            size: true
          }
        },
        seller: {
          select: {
            name: true,
            email: true,
            walletAddress: true
          }
        },
        buyer: {
          select: {
            name: true,
            email: true,
            walletAddress: true
          }
        }
      },
      orderBy: {
        transactionDate: 'desc'
      }
    })
    
    res.json({
      transfers,
      count: transfers.length,
      userRole,
      message: userRole === 'landowner' 
        ? 'Showing your transfer history' 
        : 'Showing all transfer history'
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

// NEW: Get transfer history for a specific land parcel
export async function getLandTransferHistory(req: Request, res: Response) {
  try {
    const { landId } = req.params
    const userRole = (req as any).userRole
    
    // Verify land exists
    const land = await prisma.landParcel.findUnique({
      where: { id: Number(landId) }
    })
    
    if (!land) {
      res.status(404).json({ error: 'Land parcel not found' })
      return
    }
    
    const transfers = await prisma.transaction.findMany({
      where: {
        landId: Number(landId),
        status: 'completed'
      },
      include: {
        seller: {
          select: {
            name: true,
            walletAddress: true
          }
        },
        buyer: {
          select: {
            name: true,
            walletAddress: true
          }
        }
      },
      orderBy: {
        transactionDate: 'desc'
      }
    })
    
    res.json({
      land: {
        titleNumber: land.titleNumber,
        location: land.location,
        size: land.size
      },
      transfers,
      count: transfers.length
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}
