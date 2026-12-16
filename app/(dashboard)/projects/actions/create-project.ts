"use server"

import { ActionReturn } from "@/app/types/actions.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import z from "zod"

const createProject = async (
  prevState: ActionReturn<{
    name: string
    description: string | null
    clientId: string
    ownerId: string
    budget:number
  }> | null,
  formdata: FormData
): Promise<
  ActionReturn<{
    name: string
    description: string | null
    clientId: string
    ownerId: string
    budget:number
  }>
> => {
  const name = formdata.get("name") as string
  const description = formdata.get("description") as string
  const clientId = formdata.get("client") as string
  const budget = Number(formdata.get("budget"))

  const createProjectSchema = z.object({
    name: z.string().min(3, "Name must be atleast three characters long."),
    description: z
      .string()
      .min(3, "Description must be atleast three characters long."),
    clientId: z.string("This is not a valid client.").nonempty(`Client can't be empty.`),
    budget: z.number().min(1, "Budget can't be empty."),
  })

  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return {
      sucess: "false",
      message: { Error: "not authorized to create projects" },
    }
  }

  const validatedSchema = createProjectSchema.safeParse({
    name,
    description,
    clientId,
    budget,
  })

  if (!validatedSchema.success) {
    console.log("not valid")
    const fieldErrors = validatedSchema.error.flatten().fieldErrors

    const messages: Record<string, string> = {}

    for (const [fieldName, fieldError] of Object.entries(fieldErrors)) {
      if (fieldError?.length > 0) messages[fieldName] = fieldError[0]
    }

    return {
      sucess: "false",
      message: messages,
      data: {
        name,
        description,
        clientId,
        ownerId: "",
        budget
      },
    }
  }

  const project = await prisma.project.create({
    data: {
      name,
      description,
      clientId,
      ownerId: session.user.id,
      budget:{
        create:{
          currency:'USD',
          totalAmount:budget,
          paymentMethod:'CASH'

        }
      }
    },
    
  })

  revalidatePath("/projects")
  return {
    sucess: "true",
    data: {...project,budget},
    message: "Project Created",
  }
}

export default createProject
