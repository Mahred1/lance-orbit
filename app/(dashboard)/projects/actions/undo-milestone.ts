'use server'
import { ROUTES } from "@/app/constants/routes"
import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

const undoMilestone = async (
  projectId: string,
  milestoneId: string
): Promise<
  ActionReturn<{
    id: string
    description: string | null
    title: string
    done: boolean
    projectId: string
  }>
> => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session) {
      return {
        success: "false",
        message: { error: "You are't authorized to undo a milestone" },
      }
    }

    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        ownerId: session.user.id,
      },
    })

    if (!project) {
      return {
        success: "false",
        message: { error: "Project not found." },
      }
    }

    const undoneMilestone = await prisma.milestone.update({
      data: {
        done: false,
      },
      where: {
        id: milestoneId,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: undoneMilestone,
      message: "Milestone marked as uncompleted",
    }
  } catch (error) {
    console.error("Failed to undo milestone:", error)
    return {
      success: "false",
      message: { error: "Failed to undo milestone. Please try again." },
    }
  }
}

export default undoMilestone
