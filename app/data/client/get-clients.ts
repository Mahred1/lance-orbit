import { ClientListItem, clientSelect } from "@/app/types/client.types"
import { getSession } from "@/app/data/user/get-user"
import { prisma } from "@/lib/prisma"
import "server-only"


export async function getClients(): Promise<ClientListItem[]> {
  try {
    // ge the session
    const session = await getSession()

    //verify if the session exists
    if (!session) throw new Error("Not authorized to fetch Clients")

    const clients = await prisma.client.findMany({
      select: clientSelect,
      where: {
        ownerId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return clients
  } catch (error) {
    console.error("Failed to fetch clients:", error)
    throw new Error("Failed to fetch clients.")
  }
}
