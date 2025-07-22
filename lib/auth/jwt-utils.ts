import jwt from "jsonwebtoken"

// Use a default secret for demo purposes
const JWT_SECRET = process.env.JWT_SECRET || "demo-secret-key-change-in-production"

export function signJwt(payload: object): string {
  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "24h", // Extended for demo
  })

  return token
}

export function verifyJwt<T>(token: string): T | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    return decoded as T
  } catch (error) {
    console.error("JWT Verification Failed:", error)
    return null
  }
}
