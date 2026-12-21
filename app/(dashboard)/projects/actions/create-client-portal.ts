"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { getSession } from "@/app/data/user/get-user"
import { prisma } from "@/lib/prisma"
import { createClientPortalSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"
import { randomBytes } from "node:crypto"

const createClientPortal = async (
  prevState: ActionReturn<{
    id: string
    token: string
    projectId: string
    isActive: boolean
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    id: string
    token: string
    projectId: string
    isActive: boolean
  }>
> => {
  try {
    const session = await getSession()

    if (!session) {
      return {
        success: "false",
        message: { error: "You aren't authorized to create a client portal." },
      }
    }

    const projectId = formdata.get("projectId") as string

    const validatedSchema = createClientPortalSchema.safeParse({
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
          id: "",
          token: "",
          projectId: projectId ?? "",
          isActive: true,
        },
      }
    }

    const project = await prisma.project.findFirst({
      where: {
        id: validatedSchema.data.projectId,
        ownerId: session.user.id,
      },
    })

    if (!project) {
      return {
        success: "false",
        message: { error: "Project not found." },
      }
    }

    const existingPortal = await prisma.clientPortal.findUnique({
      where: {
        projectId: validatedSchema.data.projectId,
      },
    })

    if (existingPortal) {
      return {
        success: "false",
        message: { error: "A client portal already exists for this project." },
      }
    }

    const token = randomBytes(32).toString("base64url")

    const clientPortal = await prisma.clientPortal.create({
      data: {
        token,
        projectId: validatedSchema.data.projectId,
        isActive: true,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(validatedSchema.data.projectId))

    return {
      success: "true",
      data: {
        id: clientPortal.id,
        token: clientPortal.token,
        projectId: clientPortal.projectId,
        isActive: clientPortal.isActive,
      },
      message: "Client portal created successfully.",
    }
  } catch (error) {
    console.error("Failed to create client portal:", error)
    return {
      success: "false",
      message: { error: "Failed to create client portal. Please try again." },
    }
  }
}

export default createClientPortal
