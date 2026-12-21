"use server"

import { ROUTES } from "@/app/constants/routes"
import { getSession } from "@/app/data/user/get-user"
import { ActionReturn } from "@/app/types/actions.types"
import { ClientPortalItem } from "@/app/types/project.types"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { updatePortalSchema } from "../schema"

const updateClientPortal = async (
  prevState: ActionReturn<
    Pick<ClientPortalItem, "id" | "projectId" | "isActive">
  > | null,
  formdata: FormData
): Promise<
  ActionReturn<Pick<ClientPortalItem, "id" | "projectId" | "isActive">>
> => {
  try {
    const session = await getSession()

    if (!session) {
      return {
        success: "false",
        message: { error: "You aren't authorized to update this portal." },
      }
    }

    const portalId = formdata.get("portalId") as string
    const projectId = formdata.get("projectId") as string
    const isActive = formdata.get("isActive") as string

    const validatedSchema = updatePortalSchema.safeParse({
      portalId,
      projectId,
      isActive,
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
      }
    }

    const { portalId: validPortalId, projectId: validProjectId } =
      validatedSchema.data

    const project = await prisma.project.findFirst({
      where: {
        id: validProjectId,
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
        id: validPortalId,
        projectId: validProjectId,
      },
    })

    if (!portal) {
      return {
        success: "false",
        message: { error: "Portal not found." },
      }
    }

    const portalUpdate = await prisma.clientPortal.update({
      where: {
        id: validPortalId,
        projectId: validProjectId,
      },
      data: {
        isActive: validatedSchema.data.isActive,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(validProjectId))

    return {
      success: "true",
      data: {
        id: portalUpdate.id,
        projectId: portalUpdate.projectId,
        isActive: portalUpdate.isActive,
      },
      message: "Portal access updated successfully.",
    }
  } catch (error) {
    console.error("Failed to update portal access:", error)
    return {
      success: "false",
      message: { error: "Failed to update portal access. Please try again." },
    }
  }
}

export default updateClientPortal
