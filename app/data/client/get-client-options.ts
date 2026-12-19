import { ClientOptions } from "@/app/types/client.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import "server-only"

export async function getClientOptions(): Promise<ClientOptions[]> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    const clientOptions = await prisma.client.findMany({
      where: {
        ownerId: session?.user.id,
      },
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return clientOptions
  } catch (error) {
    console.error("Failed to fetch client options:", error)
    throw new Error("Failed to fetch client options.")
  }
}
