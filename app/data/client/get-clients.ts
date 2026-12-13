import { ClientListItem, clientSelect } from "@/app/types/client.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import "server-only"


export async function getClients(): Promise<ClientListItem[]> {
  // ge the session
  const session = await auth.api.getSession({
    headers: await headers(), 
  })

  //verify if the session exists
  if (!session) throw new Error("Not authorized to fetch Clients")

  const clients = prisma.client.findMany({
    select: clientSelect,
    where: {
      projects: {
        some: {
          ownerId: session.user.id,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return clients
}
