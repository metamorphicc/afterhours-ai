import type { Course } from './data'

export function schedule(courses: Course[], weeklyHours: number) {
  const weeks: string[][] = []
  let used = 0
  for (const course of courses) {
    let remaining = course.hours
    while (remaining > 0) {
      if (used === 0) weeks.push([])
      const chunk = Math.min(remaining, weeklyHours - used)
      weeks.at(-1)!.push(course.title + ' (' + chunk + 'h)')
      used = (used + chunk) % weeklyHours
      remaining -= chunk
    }
  }
  return weeks
    .map((lessons, i) => '- Week ' + (i + 1) + ' · ' + lessons.join(' + '))
    .join('\n')
}
