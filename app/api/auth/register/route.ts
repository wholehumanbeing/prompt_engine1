import { type NextRequest, NextResponse } from "next/server"
import { signJwt } from "@/lib/auth/jwt-utils"

export async function POST(request: NextRequest) {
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
    console.error("An unexpected error occurred during registration:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
