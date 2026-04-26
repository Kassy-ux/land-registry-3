import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // Support both Authorization header and query parameter token (for exports/downloads)
  const header = req.headers.authorization
  const queryToken = req.query.token as string | undefined
  
  let token: string | undefined
  
  if (header?.startsWith('Bearer ')) {
    token = header.split(' ')[1]
  } else if (queryToken) {
    token = queryToken
  }
  
  if (!token) {
    res.status(401).json({ error: 'No token provided' })
    return
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number; role: string }
    ;(req as any).userId = decoded.userId
    ;(req as any).userRole = decoded.role
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}
