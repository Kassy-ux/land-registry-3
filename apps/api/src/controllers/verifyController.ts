import { Request, Response } from 'express'
import { verificationContract } from '../services/blockchainService'
import prisma from '../services/prismaService'
import jwt from 'jsonwebtoken'

export async function verifyParcel(req: Request, res: Response) {
  try {
    const query = String(req.params.parcelId)
    const isNumeric = !isNaN(Number(query)) && query.trim() !== ''

    // Check if user is authenticated (internal view) or public
    const authHeader = req.headers.authorization
    let isAuthenticated = false
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1]
        jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
        isAuthenticated = true
      } catch {
        // Token invalid or expired - treat as public
        isAuthenticated = false
      }
    }

    const dbParcel = await prisma.landParcel.findFirst({
      where: isNumeric ? { id: Number(query) } : { titleNumber: query },
      include: {
        ownerships: {
          include: {
            user: {
              select: { name: true, walletAddress: true }
            }
          },
          orderBy: { ownershipDate: 'desc' },
          take: 1
        }
      }
    })

    if (!dbParcel) {
      res.status(404).json({ error: 'Parcel not found' })
      return
    }

    const documents = await prisma.document.findMany({ where: { landId: dbParcel.id } })

    let onChain = null
    try {
      const [parcelDetails, history] = await Promise.all([
        verificationContract.getParcelDetails(dbParcel.id),
        verificationContract.getTransferHistory(dbParcel.id)
      ])
      onChain = {
        titleNumber: parcelDetails.parcel.titleNumber,
        location: parcelDetails.parcel.location,
        ipfsHash: parcelDetails.parcel.ipfsHash,
        status: Number(parcelDetails.parcel.status),
        currentOwner: parcelDetails.owner,
        transferHistory: history
      }
    } catch {
      // Not on chain yet
    }

    // Get current owner from database
    const currentOwner = dbParcel.ownerships?.[0]
    
    // For public view: only show sensitive data if parcel is approved
    // For authenticated users (officers, landowners): show all data
    const isApproved = dbParcel.status === 'approved'
    const showFullData = isAuthenticated || isApproved
    
    res.json({
      parcelId: dbParcel.id,
      titleNumber: dbParcel.titleNumber,
      location: showFullData ? dbParcel.location : null,
      size: showFullData ? dbParcel.size : null,
      status: dbParcel.status,
      createdAt: dbParcel.createdAt,
      currentOwnerName: showFullData ? (currentOwner?.user?.name || null) : null,
      currentOwnerWallet: showFullData ? (currentOwner?.user?.walletAddress || null) : null,
      onChain: showFullData ? onChain : null,
      documents: showFullData ? documents : []
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}
