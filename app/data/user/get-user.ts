import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { cache } from "react"
import 'server-only'
export const getSession = cache(async () => {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    return session
  } catch (error) {
    console.error("Failed to fetch session:", error)
    throw new Error("Failed to fetch session.")
  }
})
