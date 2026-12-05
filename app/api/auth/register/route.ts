import { type NextRequest, NextResponse } from "next/server"
import { JwtConfigurationError, signJwt } from "@/lib/auth/jwt-utils"

export async function POST(request: NextRequest) {
  // This demo does not validate credentials against an identity service.
  // Do not expose it as authentication in a deployment built for production.
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ message: "Demo authentication is disabled." }, { status: 503 })
  }

  try {
    const { email, password, firstName, lastName } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required." }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ message: "Password must be at least 6 characters long." }, { status: 400 })
    }

    // For demo purposes, auto-register any user
    const userId = `user-${Date.now()}`
    const payload = {
      userId,
      email,
    }
    const token = signJwt(payload)

    return NextResponse.json(
      {
        message: "User registered successfully.",
        token,
        user: { id: userId, email, firstName, lastName },
      },
      { status: 201 },
    )
  } catch (error) {
    if (error instanceof JwtConfigurationError) {
      return NextResponse.json({ message: "Authentication is unavailable." }, { status: 503 })
    }
    console.error("An unexpected error occurred during registration:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
