import { type NextRequest, NextResponse } from "next/server"
import { JwtConfigurationError, signJwt } from "@/lib/auth/jwt-utils"

export async function POST(request: NextRequest) {
  // This demo does not validate credentials against an identity service.
  // Do not expose it as authentication in a deployment built for production.
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ message: "Demo authentication is disabled." }, { status: 503 })
  }

  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required." }, { status: 400 })
    }

    // For demo purposes, let's create a simple auth check
    // In production, you'd check against your database
    if (email === "demo@promptforge.com" && password === "demo123") {
      const payload = {
        userId: "demo-user-id",
        email: email,
      }
      const token = signJwt(payload)
      return NextResponse.json({ token, user: { id: "demo-user-id", email } })
    }

    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 })
  } catch (error) {
    if (error instanceof JwtConfigurationError) {
      return NextResponse.json({ message: "Authentication is unavailable." }, { status: 503 })
    }
    console.error("An unexpected error occurred during login:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
