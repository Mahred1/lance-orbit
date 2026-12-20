"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { editUpdateSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const editUpdate = async (
  prevState: ActionReturn<{
    id: string
    title: string
    description: string | null
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    id: string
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
        message: { error: "You aren't authorized to edit an update." },
      }
    }

    const updateId = formdata.get("updateId") as string
    const title = formdata.get("title") as string
    const descriptionRaw = formdata.get("description") as string
    const description = descriptionRaw?.trim()
      ? descriptionRaw.trim()
      : undefined
    const projectId = formdata.get("projectId") as string

    const validatedSchema = editUpdateSchema.safeParse({
      title,
      description,
      updateId,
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
          id: updateId,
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

    const update = await prisma.projectUpdate.update({
      where: {
        id: updateId,
        projectId,
      },
      data: {
        title: validatedSchema.data.title,
        description: validatedSchema.data.description ?? null,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        id: update.id,
        title: update.title,
        description: update.description,
        projectId: update.projectId,
      },
      message: "Update updated successfully.",
    }
  } catch (error) {
    console.error("Failed to edit update:", error)
    return {
      success: "false",
      message: { error: "Failed to edit update. Please try again." },
    }
  }
}

export default editUpdate
