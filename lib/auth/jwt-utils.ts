import jwt from "jsonwebtoken"

const JWT_ALGORITHM = "HS256"

export class JwtConfigurationError extends Error {
  constructor() {
    super("JWT signing is not configured.")
    this.name = "JwtConfigurationError"
  }
}

function signingKey(): Buffer {
  const secret = process.env.JWT_SECRET
  if (!secret || Buffer.byteLength(secret, "utf8") < 32 || !secret.trim()) {
    throw new JwtConfigurationError()
  }
  return Buffer.from(secret, "utf8")
}

export function signJwt(payload: object): string {
  return jwt.sign(payload, signingKey(), {
    algorithm: JWT_ALGORITHM,
    expiresIn: "24h",
  })
}

export function verifyJwt<T>(token: string): T | null {
  try {
    const decoded = jwt.verify(token, signingKey(), { algorithms: [JWT_ALGORITHM] })
    return typeof decoded === "object" && decoded !== null ? (decoded as T) : null
  } catch {
    return null
  }
}
