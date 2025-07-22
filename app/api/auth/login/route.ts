import { type NextRequest, NextResponse } from "next/server"
import { signJwt } from "@/lib/auth/jwt-utils"

export async function POST(request: NextRequest) {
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
    console.error("An unexpected error occurred during login:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
