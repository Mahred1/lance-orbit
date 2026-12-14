import "server-only"
import { paymentSelect, PaymentListItem } from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const getPayments = async (
  projectId: string
): Promise<PaymentListItem[]> => {
  // get the session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // verify if the session exists
  if (!session) throw new Error("Not authorized to fetch payments")

  // fetch payments belonging to this project (owned by the user)
  const payments = await prisma.payment.findMany({
    select: paymentSelect,
    where: {
      projectId,
      project: {
        ownerId: session.user.id,
      },
    },
    orderBy: {
      paidAt: "desc",
    },
  })

  return payments
}
