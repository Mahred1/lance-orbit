import getPortal from "@/app/data/portal/get-portal"
import FilterSelect from "@/components/ui/filter-select"
import PageHeader from "@/components/ui/page-header"
import { notFound } from "next/navigation"
import MessageCard from "./_components/message-card"
import MilestoneCard from "./_components/milestone-card"
import PortalSection from "./_components/portal-section"
import ResourceItem from "./_components/resource-item"
import SummaryMetrics from "./_components/summary-metrics"

type PortalProps = {
  params: Promise<{ token: string }>
}

const Page = async ({ params }: PortalProps) => {
  const { token } = await params

  const portal = await getPortal(token)

  if (!portal) notFound()

  const project = portal.project
  const messages = project.messages

  const budget = project.budget?.totalAmount ?? 0
  const paidAmount = project.payments.reduce(
    (total, payment) => total + payment.amount,
    0
  )
  const unpaidAmount = budget > paidAmount ? budget - paidAmount : 0

  return (
    <div className="flex flex-col items-start gap-8 px-8 pb-10">
      {/* Header */}
      <PageHeader>{project.name}</PageHeader>

      {/* Messages */}
      {messages.length > 0 && (
        <ul className="flex w-full flex-col items-center gap-4">
          {messages.map(({ id, title, description, pinned }) => (
            <li key={id} className="w-full">
              <MessageCard title={title} message={description} pinned={pinned} />
            </li>
          ))}
        </ul>
      )}

      {/* Milestones Section */}
      <section className="flex w-full flex-col items-start gap-8">
        <PortalSection
          title={`Milestones (${project.milestones.filter((m) => m.done).length}/${project.milestones.length})`}
        />

        <ul className="flex w-full flex-col items-center">
          {project.milestones.map(({ id, title, description, done }, index) => {
            return (
              <li key={id} className="w-[95%]">
                <MilestoneCard
                  title={title}
                  description={description}
                  done={done}
                  isLast={project.milestones.length - 1 === index}
                />
              </li>
            )
          })}
        </ul>
      </section>

      {/* Payment Section */}
      <section className="flex w-full flex-col items-start gap-8">
        <PortalSection title="Payments" />

        {/* Payment summary */}
        <SummaryMetrics
          budget={budget}
          paid={paidAmount}
          remaining={unpaidAmount}
        />

        {/* Payment History */}
        <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
          <PortalSection title="History">
            <FilterSelect
              variant="outline"
              options={["all Payments", "latest payments", "oldest payments"]}
            />
          </PortalSection>

          {/* payments */}
          <ul className="mt-8 flex flex-col items-center gap-2">
            {project.payments.map(({ id, currency, amount, note }) => {
              return (
                <li key={id} className="w-[95%]">
                  <ResourceItem
                    title={`${currency} ${amount}`}
                    description={note ?? ""}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Updates */}
      <section className="flex w-full flex-col items-start gap-8">
        <PortalSection title="Project Updates" />

        {/* Updates */}
        <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
          <PortalSection title="Updates">
            <FilterSelect
              variant="outline"
              options={["all updates", "latest updates", "oldest updates"]}
            />
          </PortalSection>

          {/* updates list */}
          <ul className="mt-8 flex w-full flex-col items-center gap-2">
            {project.updates.map(({ id, title, description }) => {
              return (
                <li key={id} className="w-[95%]">
                  <ResourceItem title={title} description={description ?? ""} />
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Page
