import { ProjectListItems } from "@/app/types/project.types"

export function calculateCompleted(projects: ProjectListItems[]): number {
  const completedProjects = projects.filter((project) => {
    return (
      project.milestones.length > 0 &&
      project.milestones.every((milestone) => milestone.done) //check if every milestone is marked as done
    )
  })
  return completedProjects.length
}
