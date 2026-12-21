import { getProject } from "@/app/data/project/get-project"
import FilterSelect from "@/components/ui/filter-select"
import PageHeader from "@/components/ui/page-header"
import ResourceItem from "@/components/ui/resource-item"
import TitleButton from "@/components/ui/title-button"
import { requireAuth } from "@/lib/dal"
import { notFound } from "next/navigation"
import { CreateMessageModal } from "../_components/create-message-modal"
import { CreateMilestoneModal } from "../_components/create-milestone-modal"
import { CreatePaymentModal } from "../_components/create-payment-modal"
import CreateClientPortal from "../_components/create-portal"
import { CreateUpdateModal } from "../_components/create-update-modal"
import { DeletePaymentModal } from "../_components/delete-payment-modal"
import { DeleteUpdateModal } from "../_components/delete-update-modal"
import { EditPaymentModal } from "../_components/edit-payment-modal"
import { EditUpdateModal } from "../_components/edit-update-modal"
import MessageCard from "../_components/message-card"
import MilestoneCard from "../_components/milestone-card"
import ProjectBreadcrumb from "../_components/project-breadcrumb"
import SummaryMetrics from "../_components/summary-metrics"
import { calculatePaidAmount } from "../utils/calculate-paid-amount"
import { cn } from "cn"
import ClietnPortalConfig from "../_components/client-portal-config"

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  await requireAuth()
  const path = (await params).id
  const project = await getProject(path)

  if (!project) notFound()
  const messages = project?.messages ?? []

  const budget = project?.budget?.totalAmount ?? 0
  const paidAmount = project ? calculatePaidAmount(project?.payments) : 0
  const unpaidAmount = budget > paidAmount ? budget - paidAmount : 0

  return (
    <div className="flex flex-col items-start gap-8 px-8 pb-10">
      {/* Breadcrum and Heading */}
      <div className="flex flex-col gap-1.5">
        {/* Bread crumb */}
        <ProjectBreadcrumb name={project?.name ?? ""} path={path} />

        {/* Header */}
        <PageHeader>Market Reaserch</PageHeader>
      </div>

      {/* Messages */}
      <div className="flex w-full flex-col items-end gap-3">
        <CreateMessageModal />
        <ul className="flex w-full flex-col items-center gap-4">
          {messages.map(({ id, title, description, pinned }) => (
            <li key={id} className="w-full">
              <MessageCard
                title={title}
                message={description}
                pinned={pinned}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Milestones Section */}

      <section className="flex w-full flex-col items-start gap-8">
        <TitleButton
          title={`Milestones (${project?.milestones.filter((m) => m.done).length ?? 0}/${project?.milestones.length ?? 0})`}
        >
          <CreateMilestoneModal />
        </TitleButton>

        {/* Milestone Cards */}

        <ul className="flex w-full flex-col items-center">
          {project?.milestones.map(
            ({ id, title, description, done }, index) => {
              return (
                <li key={id} className="w-[95%]">
                  <MilestoneCard
                    id={id}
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
          <CreatePaymentModal />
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
            {project?.payments.map(({ id, currency, amount, note }) => {
              return (
                <li key={id} className="w-[95%]">
                  <ResourceItem
                    title={`${currency} ${amount}`}
                    description={note ?? ""}
                    editAction={
                      <EditPaymentModal
                        paymentId={id}
                        amount={amount}
                        note={note}
                      />
                    }
                    deleteAction={<DeletePaymentModal paymentId={id} />}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* updates */}
      <section className="flex w-full flex-col items-start gap-8">
        {/*Header Section*/}
        <TitleButton title="Project Updates">
          <CreateUpdateModal />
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
            {project?.updates.map(({ id, title, description }) => {
              return (
                <li key={id} className="w-[95%]">
                  <ResourceItem
                    title={title}
                    description={description ?? ""}
                    editAction={
                      <EditUpdateModal
                        updateId={id}
                        title={title}
                        description={description}
                      />
                    }
                    deleteAction={<DeleteUpdateModal updateId={id} />}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* client portal */}
      <section className="flex w-full flex-col items-center gap-8">
        {/* Header */}
        <TitleButton title="Client Portal"></TitleButton>

        {/* create Link */}

        <CreateClientPortal
          className={`${cn(project.clientPortal ? "hidden" : "visible")}`}
          projectId={project.id}
        />

        {project.clientPortal && <ClietnPortalConfig projectName={project.name} clientPortal={project.clientPortal} />}
      </section>
    </div>
  )
}

export default Page
