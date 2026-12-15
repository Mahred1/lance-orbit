import { Prisma } from "@/src/generated/prisma/client"

export const clientSelect = {
  id: true,
  name: true,
  ownerId:true,
  projects: true,
  invoices: {
    where: {
      payments: {
        some: {
          status: "COMPLETED",
        },
      },
    },
    select: {
      amount: true,
    },
  },
} satisfies Prisma.ClientSelect

export type ClientListItem = Prisma.ClientGetPayload<{
  select: typeof clientSelect
}>

export type ClientOptions = Pick<ClientListItem,"id"|"name">