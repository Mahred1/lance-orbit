import "server-only"
import { milestoneSelect, MilestoneListItem } from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const getMilestones = async (
  projectId: string
): Promise<MilestoneListItem[]> => {
  // get the session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // verify if the session exists
  if (!session) throw new Error("Not authorized to fetch milestones")

  // fetch milestones belonging to this project (owned by the user)
  const milestones = await prisma.milestone.findMany({
    select: milestoneSelect,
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

  return milestones
}
