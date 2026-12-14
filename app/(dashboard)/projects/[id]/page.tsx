import AddButton from "@/components/ui/add-button"
import PageHeader from "@/components/ui/page-header"
import TitleButton from "@/components/ui/title-button"
import { Plus } from "lucide-react"
import ProjectBreadcrumb from "../_components/project-breadcrumb"
import MessageCard from "../_components/message-card"
import MilestoneCard from "../_components/milestone-card"
import SummaryMetrics from "../_components/summary-metrics"
import FilterSelect from "@/components/ui/filter-select"
import ResourceItem from "@/components/ui/resource-item"
import { Button } from "@/components/ui/button"
import { requireAuth } from "@/lib/dal"
import { getProject } from "@/app/data/project/get-project"
import { calculatePaidAmount } from "../utils/calculate-paid-amount"

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  await requireAuth()
  const path = (await params).id
  const project = await getProject(path)
  const messages = project?.messages ?? []

  const budget = project?.budget?.totalAmount ??0
  const paidAmount = project ? calculatePaidAmount(project?.payments) : 0
  const unpaidAmount = budget - paidAmount

  return (
    <div className="flex flex-col items-start gap-8 px-8">
      {/* Breadcrum and Heading */}
      <div className="flex flex-col gap-1.5">
        {/* Bread crumb */}
        <ProjectBreadcrumb name={project?.name ?? ""} path={path} />

        {/* Header */}
        <PageHeader>Market Reaserch</PageHeader>
      </div>

      {/* Messages */}
      <ul className="flex w-full flex-col items-center gap-4">
        {messages.map(({ id, title, description, pinned }) => (
          <li key={id} className="w-full">
            <MessageCard title={title} message={description} pinned={pinned} />
          </li>
        ))}
      </ul>

      {/* Milestones Section */}

      <section className="flex w-full flex-col items-start gap-8">
        <TitleButton
          title={`Milestones (${project?.milestones.filter((m) => m.done).length}/${project?.milestones.length})`}
        >
          <AddButton text="Add">
            <Plus />
          </AddButton>
        </TitleButton>

        {/* Milestone Cards */}

        <ul className="flex w-full flex-col items-center">
          {project?.milestones.map(
            ({ id, title, description, done }, index) => {
              return (
                <li key={id} className="w-[95%]">
                  <MilestoneCard
                    title={title}
                    description={description}
                    done={done}
                    isLast={project?.milestones.length - 1 === index}
                  />
                </li>
              )
            }
          )}
        </ul>
      </section>

      {/* Payment Section */}
      <section className="flex w-full flex-col items-start gap-8">
        {/*Header Section*/}
        <TitleButton title="Payments">
          <AddButton text="Add">
            <Plus />
          </AddButton>
        </TitleButton>

        {/* Payment summary */}
        <SummaryMetrics
          budget={budget}
          paid={paidAmount}
          remaining={unpaidAmount}
        />

        {/* Paymeny History */}
        <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
          <TitleButton title="History">
            <FilterSelect
              variant="outline"
              options={["all Payments", "latest payments", "oldest payments"]}
            ></FilterSelect>
          </TitleButton>

          {/* payments */}
          <ul className="mt-8 flex flex-col items-center gap-2">
            <li className="w-[95%]">
              <ResourceItem title="MVP Builds" description="$324" />
            </li>
            <li className="w-[95%]">
              <ResourceItem title="MVP Builds" description="$324" />
            </li>
            <li className="w-[95%]">
              <ResourceItem title="MVP Builds" description="$324" />
            </li>
          </ul>
        </div>
      </section>

      {/* updates */}
      <section className="flex w-full flex-col items-start gap-8">
        {/*Header Section*/}
        <TitleButton title="Project Updates">
          <AddButton text="Add">
            <Plus />
          </AddButton>
        </TitleButton>

        {/* Updates*/}
        <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
          <TitleButton title="Updates">
            <FilterSelect
              variant="outline"
              options={["all updates", "latest updates", "oldest updates"]}
            ></FilterSelect>
          </TitleButton>

          {/* updates list */}
          <ul className="mt-8 flex w-full flex-col items-center gap-2">
            <li className="w-[95%]">
              <ResourceItem
                title="MVP Builds"
                description="Finish before the give me atep by step instruction on hw to build this n8n automation ,iclude what node to use what to name"
              />
            </li>
            <li className="w-[95%]">
              <ResourceItem
                title="MVP Builds"
                description="Finish before the give me atep by step instruction on hw to build this n8n automation ,iclude what node to use what to name"
              />
            </li>
            <li className="w-[95%]">
              <ResourceItem
                title="MVP Builds"
                description="Finish before the give me atep by step instruction on hw to build this n8n automation ,iclude what node to use what to name"
              />
            </li>
          </ul>
        </div>
      </section>

      {/* client portal */}
      <section className="flex w-full flex-col items-center gap-8">
        {/* Header */}
        <TitleButton title="Client Portal"></TitleButton>

        {/* create Link */}

        <Button className="rounded-sm px-6 py-3">New Portal</Button>
      </section>
    </div>
  )
}

export default Page
