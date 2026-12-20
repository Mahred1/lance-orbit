"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { createUpdateSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const createUpdate = async (
  prevState: ActionReturn<{
    title: string
    description: string | null
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    title: string
    description: string | null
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
        message: { error: "You aren't authorized to create an update." },
      }
    }

    const title = formdata.get("title") as string
    const descriptionRaw = formdata.get("description") as string
    const description = descriptionRaw?.trim()
      ? descriptionRaw.trim()
      : undefined
    const projectId = formdata.get("projectId") as string

    const validatedSchema = createUpdateSchema.safeParse({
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
          title: title ?? "",
          description: description ?? null,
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

    const update = await prisma.projectUpdate.create({
      data: {
        title: validatedSchema.data.title,
        description: validatedSchema.data.description ?? null,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        title: update.title,
        description: update.description,
        projectId: update.projectId,
      },
      message: "Update created successfully.",
    }
  } catch (error) {
    console.error("Failed to create update:", error)
    return {
      success: "false",
      message: { error: "Failed to create update. Please try again." },
    }
  }
}

export default createUpdate
