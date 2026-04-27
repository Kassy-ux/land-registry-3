import { Router } from 'express'
import { 
  initiateTransfer, 
  getPendingTransfers,
  getTransferHistory,
  getLandTransferHistory 
} from '../controllers/transferController'
import { requireAuth } from '../middleware/requireAuth'

const router = Router()
router.get('/pending', requireAuth, getPendingTransfers)
router.post('/initiate', requireAuth, initiateTransfer)

// Transfer history endpoints
router.get('/history', requireAuth, getTransferHistory)  // All transfers (role-based)
router.get('/history/:landId', requireAuth, getLandTransferHistory)  // Specific land parcel

export default router
