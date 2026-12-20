import { headers } from "next/headers"
import { auth } from "./auth"
import { redirect, unstable_rethrow } from "next/navigation"
import { ROUTES } from "@/app/constants/routes"
import { getSession } from "@/app/data/user/get-user"

export const requireAuth = async () => {
  try {
    const session = await getSession()

    if (!session) {
      redirect(ROUTES.LOGIN)
    }
    return session
  } catch (error) {
    unstable_rethrow(error)
    console.error("Failed to verify authentication:", error)
    throw new Error("Failed to verify authentication.")
  }
}

export const requireGuest = async () => {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    if (session) {
      redirect(ROUTES.DASHBOARD)
    }
  } catch (error) {
    unstable_rethrow(error)
    console.error("Failed to verify authentication:", error)
    throw new Error("Failed to verify authentication.")
  }
}
