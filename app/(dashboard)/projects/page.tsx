import { ROUTES } from "@/app/constants/routes"
import { getClientOptions } from "@/app/data/client/get-client-options"
import { getProjects } from "@/app/data/project/get-projects"
import DashboardCard from "@/components/ui/dashboard-card"
import FilterSelect from "@/components/ui/filter-select"
import PageHeader from "@/components/ui/page-header"
import SearchFilter from "@/components/ui/search-filter"
import { requireAuth } from "@/lib/dal"
import ProjectCard from "./_components/project-card"
import { ProjectCreateModal } from "./_components/project-create-modal"
import { calculateCompleted } from "./utils/calculate-completed"
import { calculateProjectProgress } from "./utils/calculate-progress"

const page = async () => {
  await requireAuth()

  const projects = await getProjects()
  const clientOptions = await getClientOptions()

  const completedProjects = calculateCompleted(projects)
  const totalProjects = projects.length
  const activeProjects = totalProjects - completedProjects

  return (
    <div className="flex flex-col items-start gap-8 px-8">
      {/* Header */}
      <PageHeader>Projects</PageHeader>

      {/* Project Stat Cards */}
      <section className="flex flex-wrap items-center gap-4">
        <DashboardCard
          title="Total Projects"
          value={totalProjects}
          metricDesc="Completed / Uncompleted"
        />
        <DashboardCard
          title="Active Projects"
          value={activeProjects}
          metricDesc="Uncompleted Projects"
        />
        <DashboardCard
          title="Completed Projects"
          value={completedProjects}
          metricDesc="Completed Projects"
        />
      </section>
      {/* Search bar & fiter*/}
      <SearchFilter>
        <div className="flex items-center gap-2">
          <FilterSelect options={["all", "completed", "Uncompleted"]} />
          <ProjectCreateModal
            clientOptions={clientOptions.map((option) => option)}
          />
        </div>
      </SearchFilter>

      {/* Projects */}

      <section className="min-w-full">
        <ul className="grid h-fit min-w-full auto-rows-fr grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] items-stretch justify-items-center gap-x-6 gap-y-4">
          {projects.map(
            ({ id, name, client, description, createdAt, milestones }) => {
              return (
                <li key={id} className="h-full min-w-full">
                  <ProjectCard
                    id={id}
                    title={name}
                    description={description ?? "No Description"}

                    image="/project image.jpg"
                    progressValue={calculateProjectProgress(milestones)}
                    clientLink={ROUTES.CLIENT_DETAIL(client.name)}
                    clientName={client.name}
                    date={createdAt}
                  ></ProjectCard>
                </li>
              )
            }
          )}
        </ul>
      </section>
    </div>
  )
}

export default page
