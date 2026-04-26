import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'

dotenv.config()

const app = express()

const allowedOrigins: string[] = [
  'https://land-registry-v2.vercel.app',
  process.env.FRONTEND_URL || '',
  'http://localhost:5000',
  'http://localhost:5001',
  'http://localhost:5173'
].filter(origin => origin !== '')

app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ 
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())

import authRoutes from './routes/auth'
import parcelRoutes from './routes/parcels'
import transferRoutes from './routes/transfers'
import documentRoutes from './routes/documents'
import verifyRoutes from './routes/verify'
import adminRoutes from './routes/admin'

app.use('/api/auth', authRoutes)
app.use('/api/parcels', parcelRoutes)
app.use('/api/transfers', transferRoutes)
app.use('/api/documents', documentRoutes)
app.use('/api/verify', verifyRoutes)
app.use('/api/admin', adminRoutes)

app.get('/health', (_, res) => res.json({ status: 'ok' }))

const webDist = path.resolve(__dirname, '../../web/dist')
if (fs.existsSync(webDist)) {
  app.use(express.static(webDist))
  app.get(/^\/(?!api\/|health$).*/, (_req, res) => {
    res.sendFile(path.join(webDist, 'index.html'))
  })
}

const PORT = Number(process.env.PORT) || 3001
app.listen(PORT, () => console.log(`API running on port ${PORT}`))

