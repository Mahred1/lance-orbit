"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { createProjectMessage } from "../schema"

const createMessage = async (
  prevState: ActionReturn<{
    title: string
    description: string
    pinned: boolean
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    title: string
    description: string
    pinned: boolean
    projectId: string
  }>
> => {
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
  const pinned = formdata.get("pinned")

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
        pinned: false,
      },
    }
  }

  const message = await prisma.message.create({
    data: {
      title,
      description,
      pinned: false,
      projectId,
    },
  })

  return {
    success: "true",
    data: message,
    message: "Message created successfully.",
  }
}

export default createMessage
