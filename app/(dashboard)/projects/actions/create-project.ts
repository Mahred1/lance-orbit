"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { getSession } from "@/app/data/user/get-user"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createProjectSchema } from "../schema"
import { ROUTES } from "@/app/constants/routes"

const createProject = async (
  prevState: ActionReturn<{
    name: string
    description: string | null
    clientId: string
    ownerId: string
    budget: number
    clientPortal: {
      id: string
      token: string
      projectId: string
      isActive: boolean
    } | null
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    name: string
    description: string | null
    clientId: string
    ownerId: string
    budget: number
    clientPortal: {
      id: string
      token: string
      projectId: string
      isActive: boolean
    } | null
  }>
> => {
  try {
    const name = formdata.get("name") as string
    const description = formdata.get("description") as string
    const clientId = formdata.get("client") as string
    const budget = Number(formdata.get("budget"))

    const session = await getSession()

    if (!session) {
      return {
        success: "false",
        message: { error: "not authorized to create projects" },
      }
    }

    const validatedSchema = createProjectSchema.safeParse({
      name,
      description,
      clientId,
      budget,
    })

    if (!validatedSchema.success) {
      const fieldErrors = validatedSchema.error.flatten().fieldErrors

      const messages: Record<string, string> = {}

      for (const [fieldName, fieldError] of Object.entries(fieldErrors)) {
        if (fieldError?.length > 0) messages[fieldName] = fieldError[0]
      }

      return {
        success: "false",
        message: messages,
        data: {
          name,
          description,
          clientId,
          ownerId: "",
          budget,
          clientPortal: null,
        },
      }
    }

    const project = await prisma.project.create({
      data: {
        name,
        description,
        clientId,
        ownerId: session.user.id,
        budget: {
          create: {
            currency: "USD",
            totalAmount: budget,
            paymentMethod: "CASH",
          },
        },
      },
    })
    revalidatePath(ROUTES.PROJECTS)

    return {
      success: "true",
      data: { ...project, budget, clientPortal: null },
      message: "Project Created",
    }
  } catch (error) {
    console.error("Failed to create project:", error)
    return {
      success: "false",
      message: { error: "Failed to create project. Please try again." },
    }
  }
}

export default createProject
