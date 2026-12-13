import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@/src/generated/prisma/client"
import { headers } from "next/headers"

export const clientSelect = {
  name: true,
  invoices: {
    where: {
      payments: {
        some: {
          status: "COMPLETED",
        },
      },
    },
    select: {
      amount: true,
    },
  },
} satisfies Prisma.ClientSelect

export type ClientListItem = Prisma.ClientGetPayload<{
  select: typeof clientSelect
}>

export async function getClients() {
  // ge the session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  //verify if the session exists
  if (!session) throw new Error("Not authorized to fetch projects")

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
