export function calculateProjectProgress(
  milestones: { done: boolean }[]
): number {

  if(milestones.length===0) return 0
  const completedMilestones = milestones.filter(
    (milestone) => milestone.done === true
  )
  const completePercentage =
    (completedMilestones.length * 100) / milestones.length

  return completePercentage
}
