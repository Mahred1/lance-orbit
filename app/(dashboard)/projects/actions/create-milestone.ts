"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { createMilestoneSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const createMilestone = async (
  prevState: ActionReturn<{
    title: string
    description: string | null
    done: boolean
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    title: string
    description: string | null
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
        message: { error: "You aren't authorized to create a milestone." },
      }
    }

    const title = formdata.get("title") as string
    const descriptionRaw = formdata.get("description") as string
    const description = descriptionRaw?.trim() ? descriptionRaw : undefined
    const projectId = formdata.get("projectId") as string

    const validatedSchema = createMilestoneSchema.safeParse({
      title,
      description,
      projectId,
    })

    if (!validatedSchema.success) {
      const fieldErrors = validatedSchema.error.flatten().fieldErrors

      const messages: Record<string, string> = {}

      for (const [field, error] of Object.entries(fieldErrors)) {
        if (error?.length) messages[field] = error[0]
      }

      return {
        success: "false",
        message: messages,
        data: {
          title,
          description: description ?? null,
          done: false,
          projectId,
        },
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

    const milestone = await prisma.milestone.create({
      data: {
        title,
        description: description ?? null,
        done: false,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        title: milestone.title,
        description: milestone.description,
        done: false,
        projectId: milestone.projectId,
      },
      message: "Milestone created successfully.",
    }
  } catch (error) {
    console.error("Failed to create milestone:", error)
    return {
      success: "false",
      message: { error: "Failed to create milestone. Please try again." },
    }
  }
}

export default createMilestone
