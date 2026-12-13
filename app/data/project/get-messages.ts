import "server-only"
import { messageSelect, MessageListItem } from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const getMessages = async (
  projectId: string
): Promise<MessageListItem[]> => {
  // get the session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // verify if the session exists
  if (!session) throw new Error("Not authorized to fetch messages")

  // fetch messages belonging to this project (owned by the user)
  const messages = await prisma.message.findMany({
    select: messageSelect,
    where: {
      projectId,
      project: {
        ownerId: session.user.id,
      },
    },
    orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
  })

  return messages
}
