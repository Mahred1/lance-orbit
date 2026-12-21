"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { getSession } from "@/app/data/user/get-user"
import { prisma } from "@/lib/prisma"
import { deleteClientPortalSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const deleteClientPortal = async (
  prevState: ActionReturn<{
    id: string
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    id: string
    projectId: string
  }>
> => {
  try {
    const session = await getSession()

    if (!session) {
      return {
        success: "false",
        message: { error: "You aren't authorized to delete a client portal." },
      }
    }

    const portalId = formdata.get("portalId") as string
    const projectId = formdata.get("projectId") as string

    const validatedSchema = deleteClientPortalSchema.safeParse({
      portalId,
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
          id: portalId,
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

    const portal = await prisma.clientPortal.findFirst({
      where: {
        id: portalId,
        projectId,
      },
    })

    if (!portal) {
      return {
        success: "false",
        message: { error: "Portal not found." },
      }
    }

    const deletedPortal = await prisma.clientPortal.delete({
      where: {
        id: portalId,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        id: deletedPortal.id,
        projectId: deletedPortal.projectId,
      },
      message: "Client portal deleted successfully.",
    }
  } catch (error) {
    console.error("Failed to delete client portal:", error)
    return {
      success: "false",
      message: { error: "Failed to delete client portal. Please try again." },
    }
  }
}

export default deleteClientPortal
