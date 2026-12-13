import FilterSelect from "@/components/ui/filter-select"
import PageHeader from "@/components/ui/page-header"
import SearchFilter from "@/components/ui/search-filter"
import { requireAuth } from "@/lib/dal"
import React from "react"
import ClientCard from "./_components/client-card"
import { getClients } from "@/app/data/client/get-clients"
import { amountPaidByClient } from "./utils/paid-by-client"

const page = async () => {
  await requireAuth()
  const clients = await getClients()

  
  return (
    <div className="flex flex-col items-start gap-8 px-8">
      {/* page Header */}
      <PageHeader>Clients</PageHeader>

      {/* seearch filter */}
      <SearchFilter>
        <FilterSelect options={["all", "repeat"]}></FilterSelect>
      </SearchFilter>
      {/* clietns list */}
      <ul>
        {clients.map((client) => {
          return (
            <li key={client.id}>
              <ClientCard
                name={client.name}
                numberOfProjects={client.projects.length}
                paidAmount={amountPaidByClient(client)}
                imageUrl="/project image.jpg"
              ></ClientCard>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default page
