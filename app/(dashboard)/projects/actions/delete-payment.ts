"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { deletePaymentSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const deletePayment = async (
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
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session) {
      return {
        success: "false",
        message: { error: "You aren't authorized to delete a payment." },
      }
    }

    const paymentId = formdata.get("paymentId") as string
    const projectId = formdata.get("projectId") as string

    const validatedSchema = deletePaymentSchema.safeParse({
      paymentId,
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
          id: paymentId,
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

    const payment = await prisma.payment.delete({
      where: {
        id: paymentId,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        id: payment.id,
        projectId: payment.projectId,
      },
      message: "Payment deleted successfully.",
    }
  } catch (error) {
    console.error("Failed to delete payment:", error)
    return {
      success: "false",
      message: { error: "Failed to delete payment. Please try again." },
    }
  }
}

export default deletePayment
