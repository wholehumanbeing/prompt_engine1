import { hash, compare } from "bcryptjs"

const SALT_ROUNDS: number = 10

export const hashPassword = async (password: string): Promise<string> => {
  try {
    const hashedPassword = await hash(password, SALT_ROUNDS)
    return hashedPassword
  } catch (error) {
    console.error("Password hashing failed:", error)
    throw new Error("Could not hash password.")
  }
}

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  try {
    const isMatch = await compare(password, hash)
    return isMatch
  } catch (error) {
    console.error("Password comparison failed:", error)
    return false
  }
}
