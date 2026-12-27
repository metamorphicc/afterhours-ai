import { useState, useEffect, useRef } from 'react'
import { Timer, RotateCcw, Pause, Play, Heart } from 'lucide-react'

const session = 25 * 60
const initialTitle = document.title
export function useClock() {
  const [left, setLeft] = useState(session)
  const [until, setUntil] = useState(0)
  useEffect(() => {
    if (!until) return
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      setLeft(seconds)
      if (!seconds) setUntil(0)
    }
    tick()
    const id = setInterval(tick, 500)
    return () => clearInterval(id)
  }, [until])
  const active = !!until || left !== session
  const label =
    left === 0
      ? 'Done!'
      : String(Math.floor(left / 60)).padStart(2, '0') +
        ':' +
        String(left % 60).padStart(2, '0')
  const action = until
    ? 'Pause timer'
    : left === session
      ? 'Start 25-minute focus timer'
      : left
        ? 'Resume timer'
        : 'Start another session'
  useEffect(() => {
    document.title = active ? label + ' · Afterhours' : initialTitle
    return () => {
      document.title = initialTitle
    }
  }, [active, label])
  function toggle() {
    if (!left) setLeft(session)
    setUntil(until ? 0 : Date.now() + (left || session) * 1000)
  }
  function reset() {
    setUntil(0)
    setLeft(session)
  }
  return { active, label, action, toggle, reset, running: !!until }
}
type Clock = ReturnType<typeof useClock>
export function TimerKey({ clock: c }: { clock: Clock }) {
  return (
    <div className="timer-key">
      <button aria-label={c.action} onClick={c.toggle} title={c.action}>
        {c.running ? (
          <Pause size={16} />
        ) : c.active ? (
          <Play size={16} />
        ) : (
          <Timer size={18} />
        )}
        {c.active ? <b>{c.label}</b> : <span>Focus timer</span>}
      </button>
      {c.active && (
        <button title="Reset timer" aria-label="Reset timer" onClick={c.reset}>
          <RotateCcw size={15} />
        </button>
      )}
      <span className="sr" role="status">
        {c.label === 'Done!' ? 'Focus session complete' : ''}
      </span>
    </div>
  )
}
export function StudyRoom({ clock: c }: { clock: Clock }) {
  const [heart, setHeart] = useState(0)
  const timeout = useRef(0)
  useEffect(() => () => clearTimeout(timeout.current), [])
  function pet() {
    clearTimeout(timeout.current)
    setHeart((x) => x + 1)
    timeout.current = window.setTimeout(() => setHeart(0), 1450)
  }
  return (
    <div className="room">
      <div className="backdrop">
        <img
          src="./night.webp"
          alt="A sleeping cat on a computer overlooking the city at night"
          fetchPriority="high"
          width="2172"
          height="724"
        />
        {[
          [52, 19],
          [62, 8],
          [66, 21],
          [70, 13],
          [81, 9],
          [56, 33],
          [60, 47],
          [86, 27],
          [49, 45],
          [55, 60],
        ].map(([x, y], i) => (
          <i
            key={x}
            className="glint"
            style={{
              left: x + '%',
              top: y + '%',
              animationDelay: -1.37 * i + 's',
            }}
          />
        ))}
        <i className="meteor" />
        <i className="lamp" />
        <i className="steam" aria-hidden="true" />
        <i className="steam second" aria-hidden="true" />
        <button className="cat" onClick={pet} aria-label="Pet the cat">
          {heart > 0 ? (
            <Heart className="heart" key={heart} fill="currentColor" />
          ) : (
            <span aria-hidden="true">z</span>
          )}
        </button>
        <button
          className={'screen' + (c.active ? ' awake' : '')}
          onClick={c.toggle}
          aria-label={c.action}
          title={c.action}
        >
          <span>{c.active ? c.label : '25:00'}</span>
          <small>
            {c.running
              ? 'PAUSE'
              : c.active && c.label !== 'Done!'
                ? 'RESUME'
                : 'FOCUS'}
          </small>
        </button>
      </div>
    </div>
  )
}
