export function calculateProjectProgress(
  milestones: { done: boolean }[]
): number {
  const completedMilestones = milestones.filter(
    (milestone) => milestone.done === true
  )
  const completePercentage =
    (completedMilestones.length * 100) / milestones.length

  return completePercentage
}
