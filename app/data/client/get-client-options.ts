import { ClientOptions } from "@/app/types/client.types"
import { getSession } from "@/app/data/user/get-user"
import { prisma } from "@/lib/prisma"
import "server-only"

export async function getClientOptions(): Promise<ClientOptions[]> {
  try {
    const session = await getSession()

    if(!session) throw new Error("Not authorized")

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
