import type { Course } from './data'
import { ArrowUpRight, Check, Plus } from 'lucide-react'

export function Trail({
  route,
  done,
  open,
  toggleDone,
}: {
  route: Course[]
  done: string[]
  open: (course: Course) => void
  toggleDone: (id: string) => void
}) {
  const next = route.find((c) => !done.includes(c.id))
  return (
    <ol className="route-grid">
      {route.map((c, i) => {
        const complete = done.includes(c.id)
        return (
          <li
            key={c.id}
            className={
              'route-step' +
              (complete ? ' complete' : next === c ? ' next' : '')
            }
          >
            <div className="route-top">
              <span>0{i + 1}</span>
              {next === c && (
                <img
                  src="./favicon.svg"
                  width="30"
                  height="30"
                  alt="Next course"
                />
              )}
              <button
                onClick={() => toggleDone(c.id)}
                aria-label={
                  (complete ? 'Mark incomplete ' : 'Mark complete ') + c.title
                }
                aria-pressed={complete}
              >
                {complete ? <Check size={18} /> : <Plus size={18} />}
              </button>
            </div>
            <span className="route-provider">{c.provider}</span>
            <h4>
              <button className="title-button" onClick={() => open(c)}>
                {c.title}
              </button>
            </h4>
            <span className="route-time">
              ~{c.hours} hours{' '}
              <button
                aria-label={'Step ' + (i + 1) + ' · ' + c.title}
                onClick={() => open(c)}
              >
                <ArrowUpRight size={18} />
              </button>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
