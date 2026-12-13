import { ClientListItem } from "@/app/data/client/get-clients"

export function amountPaidByClient(client: ClientListItem) {
  return client.invoices.length === 0
    ? 0
    : client.invoices.reduce((sum, invoice) => sum + invoice.amount, 0)
}
