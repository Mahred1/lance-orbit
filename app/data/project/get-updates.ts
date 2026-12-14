import "server-only"
import {
  projectUpdateSelect,
  ProjectUpdateListItem,
} from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const getUpdates = async (
  projectId: string
): Promise<ProjectUpdateListItem[]> => {
  // get the session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // verify if the session exists
  if (!session) throw new Error("Not authorized to fetch updates")

  // fetch updates belonging to this project (owned by the user)
  const updates = await prisma.projectUpdate.findMany({
    select: projectUpdateSelect,
    where: {
      projectId,
      project: {
        ownerId: session.user.id,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return updates
}
