import { Request, Response } from 'express'
import prisma from '../services/prismaService'

export async function uploadDocument(req: Request, res: Response) {
  try {
    const { landId, documentType, fileHash } = req.body
    if (!fileHash) { 
      res.status(400).json({ error: 'No file hash provided' })
      return 
    }
    
    const doc = await prisma.document.create({
      data: {
        landId: Number(landId),
        fileHash,
        documentType
      }
    })
    res.status(201).json(doc)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}
