import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'marketbloom_jwt_secret_2025'

export interface AdminPayload {
  admin: boolean
  timestamp: number
  iat?: number
  exp?: number
}

export const verifyAdminToken = (token: string): boolean => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminPayload
    return decoded.admin === true
  } catch (error) {
    console.error('JWT verification failed:', error)
    return false
  }
}

export const createAdminToken = (): string => {
  return jwt.sign(
    { 
      admin: true, 
      timestamp: Date.now() 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  )
}