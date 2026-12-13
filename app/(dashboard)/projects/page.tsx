import DashboardCard from "@/components/ui/dashboard-card"
import FilterSelect from "@/components/ui/filter-select"
import PageHeader from "@/components/ui/page-header"
import SearchFilter from "@/components/ui/search-filter"
import ProjectCard from "./_components/project-card"
import { ROUTES } from "@/app/constants/routes"
import { requireAuth } from "@/lib/dal"
import { getProjects } from "@/app/data/project/get-projects"
import { calculateProjectProgress } from "./utils/calculate-progress"
import { calculateCompleted } from "./utils/calculate-completed"

const page = async () => {
  await requireAuth()

  const projects = await getProjects()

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
        <FilterSelect options={["all", "completed", "Uncompleted"]} />
      </SearchFilter>

      {/* Projects */}

      <section className="grid h-fit min-w-full auto-rows-fr grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] place-items-center gap-x-6 gap-y-4">
        <ul>
          {projects.map(
            ({ id, name, client, description, createdAt, milestones }) => {
              return (
                <li key={id}>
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
