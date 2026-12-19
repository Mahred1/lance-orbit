"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { createProjectMessage } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const createMessage = async (
  prevState: ActionReturn<{
    title: string
    description: string
    pinned: string
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    title: string
    description: string
    pinned: string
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
        message: { error: "You are't authorized to create a message" },
      }
    }

    const title = formdata.get("title") as string
    const description = formdata.get("description") as string
    const projectId = formdata.get("projectId") as string
    const pinned = formdata.get("pinned") as string

    const validatedSchema = createProjectMessage.safeParse({
      title,
      description,
      projectId,
      pinned,
    })

    if (!validatedSchema.success) {
      const fieldErrors = validatedSchema.error.flatten().fieldErrors

      const messages: Record<string, string> = {}

      for (const [field, error] of Object.entries(fieldErrors)) {
        messages[field] = error[0]
      }

      return {
        success: "false",
        message: messages,
        data: {
          title,
          description,
          projectId,
          pinned,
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

    const newMessage = await prisma.message.create({
      data: {
        title,
        description,
        pinned: pinned === "on",
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))
    return {
      success: "true",
      data: { ...newMessage, pinned },
      message: "Message created successfully.",
    }
  } catch (error) {
    console.error("Failed to create message:", error)
    return {
      success: "false",
      message: { error: "Failed to create message. Please try again." },
    }
  }
}

export default createMessage
