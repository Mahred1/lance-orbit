"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { createPaymentSchema } from "../schema"
import { revalidatePath } from "next/cache"
import { ROUTES } from "@/app/constants/routes"

const createPayment = async (
  prevState: ActionReturn<{
    amount: number
    note: string | null
    projectId: string
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    amount: number
    note: string | null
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
        message: { error: "You aren't authorized to create a payment." },
      }
    }

    const amountRaw = formdata.get("amount") as string
    const amount = Number(amountRaw)
    const noteRaw = formdata.get("note") as string
    const note = noteRaw?.trim() ? noteRaw.trim() : undefined
    const projectId = formdata.get("projectId") as string

    const validatedSchema = createPaymentSchema.safeParse({
      amount,
      note,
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
          amount: amount,
          note: note ?? null,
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

    const payment = await prisma.payment.create({
      data: {
        amount: validatedSchema.data.amount,
        currency: "USD",
        note: validatedSchema.data.note ?? null,
        projectId,
      },
    })

    revalidatePath(ROUTES.PROJECT_DETAIL(projectId))

    return {
      success: "true",
      data: {
        amount: payment.amount,
        note: payment.note,
        projectId: payment.projectId,
      },
      message: "Payment created successfully.",
    }
  } catch (error) {
    console.error("Failed to create payment:", error)
    return {
      success: "false",
      message: { error: "Failed to create payment. Please try again." },
    }
  }
}

export default createPayment
