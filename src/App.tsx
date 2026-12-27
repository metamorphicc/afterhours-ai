import { Access, profile, creator, accessKey, hasAccess } from './Access'
import { StudyRoom, TimerKey, useClock } from './StudyRoom'
import { LockKeyhole, LayoutGrid, List, ArrowDown, Menu } from 'lucide-react'
import { CourseArt } from './CourseArt'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  Bookmark,
  Check,
  Search,
  X,
  Download,
  Clock3,
  Plus,
  Minus,
  Command,
  Github,
  Shuffle,
} from 'lucide-react'
import { courses, paths, topics, checked } from './data'
import { Trail } from './Trail'
import { schedule } from './planner'
import type { Course } from './data'

function readList(key: string) {
  try {
    const x = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(x)
      ? x.filter((v): v is string => typeof v === 'string')
      : []
  } catch {
    return []
  }
}
function App() {
  const clock = useClock()
  const [compact, setCompact] = useState(false)
  const [menu, setMenu] = useState(false)
  const [unlocked, setUnlocked] = useState(hasAccess)
  const [request, setRequest] = useState<
    'browse' | 'course' | 'download' | null
  >(null)
  function unlock() {
    setUnlocked(true)
    try {
      localStorage.setItem(accessKey, 'yes')
    } catch {
      setStorageError(true)
    }
    setRequest(null)
    if (request === 'download') exportPlan()
    if (request === 'browse') {
      setQuery('')
      setOnlySaved(false)
      setTopic('All courses')
      requestAnimationFrame(() =>
        document.getElementById('catalog')?.scrollIntoView(),
      )
    }
    if (request === 'course')
      requestAnimationFrame(() =>
        dialog.current
          ?.querySelector<HTMLAnchorElement>('.detail-actions a')
          ?.focus(),
      )
  }

  const [saved, setSaved] = useState(() => readList('afterhours-saved'))
  const [done, setDone] = useState(() => readList('afterhours-done'))
  const [storageError, setStorageError] = useState(false)
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All courses')
  const [onlySaved, setOnlySaved] = useState(false)
  const [pathId, setPathId] = useState(
    () => new URLSearchParams(location.search).get('path') || 'agents',
  )
  const [hours, setHours] = useState(() => {
    const h = Number(new URLSearchParams(location.search).get('hours'))
    return h >= 2 && h <= 20 && h % 2 === 0 ? h : 6
  })
  useEffect(() => {
    const u = new URL(location.href)
    if (u.searchParams.has('hours') || hours !== 6) {
      u.searchParams.set('hours', String(hours))
      history.replaceState(null, '', u)
    }
  }, [hours])
  const [selected, setSelected] = useState<Course | null>(null)
  const [message, setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const activePath = paths.find((p) => p.id === pathId) || paths[0]
  const route = activePath.ids.map((id) => courses.find((c) => c.id === id)!)
  const routeHours = route.reduce((a, c) => a + c.hours, 0)
  const progress = route.filter((c) => done.includes(c.id)).length
  useEffect(() => {
    try {
      localStorage.setItem('afterhours-saved', JSON.stringify(saved))
      localStorage.setItem('afterhours-done', JSON.stringify(done))
    } catch {
      setStorageError(true)
    }
  }, [saved, done])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        !document.querySelector('dialog[open]') &&
        (e.ctrlKey || e.metaKey) &&
        e.key === 'k'
      ) {
        e.preventDefault()
        document.getElementById('catalog')?.scrollIntoView()
        search.current?.focus({ preventScroll: true })
      }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  useEffect(() => {
    if (selected) dialog.current?.showModal()
    else dialog.current?.close()
  }, [selected])
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 3500)
    return () => clearTimeout(t)
  }, [message])
  const toggleSave = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const toggleDone = (id: string) =>
    setDone((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  function choosePath(id: string) {
    setPathId(id)
    const u = new URL(location.href)
    u.searchParams.set('path', id)
    history.replaceState(null, '', u)
  }
  function exportPlan() {
    const text =
      `# Afterhours / ${activePath.name}\n\n${hours} hours per week · about ${Math.ceil(routeHours / hours)} weeks\nTime estimates by Afterhours. Adjust to your pace.\n\n` +
      route
        .map(
          (c, i) =>
            `## ${i + 1}. ${c.title}\n\n- [${done.includes(c.id) ? 'x' : ' '}] ${c.provider} · ${c.hours} hours estimated\n${c.url}\n\nBuild: ${c.outcome}\nPrerequisites: ${c.prerequisites}\nAccess: ${c.catch}\n`,
        )
        .join('\n') +
      `\n## Weekly schedule\n\n${schedule(route, hours)}\n\n## Final project\n\n${activePath.project}\n\nSources checked ${checked}.\n`
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `afterhours-${activePath.id}.md`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage('Plan export started.')
  }
  async function share() {
    try {
      const u = new URL(location.href)
      u.hash = 'paths'
      u.searchParams.set('path', activePath.id)
      await navigator.clipboard.writeText(u.href)
      setMessage('Link copied. Your chosen path is included.')
    } catch {
      setMessage('Copy the address from your browser to share this path.')
    }
  }
  const filtered = courses.filter(
    (c) =>
      (topic === 'All courses' || c.topic === topic) &&
      (!onlySaved || saved.includes(c.id)) &&
      `${c.title} ${c.provider} ${c.topic} ${c.description}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  )
  return (
    <>
      <a className="skip" href="#catalog">
        Skip to courses
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape') setMenu(false)
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)
        }}
      >
        <div className="nav wrap">
          <a href="#" className="brand" aria-label="Afterhours home">
            <span aria-hidden="true" className="brand-icon" />
            Afterhours
          </a>
          <nav
            id="links"
            className={menu ? 'open' : ''}
            aria-label="Main"
            onClick={() => setMenu(false)}
          >
            <a href="#catalog">Courses</a>
            <a href="#paths">Study paths</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <TimerKey clock={clock} />
            <button
              className="saved-nav"
              aria-label="Saved courses"
              aria-pressed={onlySaved}
              onClick={() => {
                setQuery('')
                setTopic('All courses')
                setOnlySaved(!onlySaved)
                document.getElementById('catalog')?.scrollIntoView()
              }}
            >
              <Bookmark size={16} />

              <span>{saved.length}</span>
            </button>
            <a
              className="author"
              href={profile}
              target="_blank"
              rel="noreferrer"
              aria-label="Morph on X, @morpphhhaw"
            >
              <img src="./morph.jpg" width="36" height="36" alt="" />
              <span>@{creator}</span>
            </a>
            <button
              aria-label="Navigation"
              aria-expanded={menu}
              aria-controls="links"
              className="menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <StudyRoom clock={clock} />
          <div className="hero-grid wrap">
            <div className="hero-copy">
              <h1>
                Learn AI
                <br />
                <span>after hours.</span>
              </h1>
              <p>
                {courses.length} free courses from Harvard, Google, and more.
                Pick a path and study at your own pace.
              </p>
              <div className="hero-actions">
                {unlocked ? (
                  <a className="button primary" href="#catalog">
                    Browse courses <ArrowRight size={18} />
                  </a>
                ) : (
                  <button
                    className="button primary"
                    onClick={() => setRequest('browse')}
                  >
                    <LockKeyhole size={16} />
                    Unlock courses
                  </button>
                )}
                <a className="text-link" href="#paths">
                  Study paths <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="catalog" className="catalog wrap">
          <div className="section-head">
            <h2>Course library</h2>
            <div className="catalog-tools">
              <label className="search-box">
                <Search size={19} />
                <input
                  ref={search}
                  aria-label="Search courses"
                  type="search"
                  placeholder="Search courses…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <kbd>
                  <Command size={12} /> K
                </kbd>
              </label>
              <button
                className="shuffle"
                aria-label="Surprise me"
                title="Open a random course"
                onClick={() =>
                  setSelected(
                    courses[Math.floor(Math.random() * courses.length)],
                  )
                }
              >
                <Shuffle size={17} />
                <span>Surprise me</span>
              </button>
              <div
                className="view-switch"
                role="group"
                aria-label="Course layout"
              >
                <button
                  aria-label="Grid view"
                  aria-pressed={!compact}
                  onClick={() => setCompact(false)}
                >
                  <LayoutGrid size={18} />
                </button>
                <button
                  aria-label="List view"
                  aria-pressed={compact}
                  onClick={() => setCompact(true)}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="catalog-layout">
            <div className="topic-list">
              {['All courses', ...topics].map((t) => (
                <button
                  className={topic === t ? 'active' : ''}
                  key={t}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t}
                  <span>
                    {t === 'All courses'
                      ? courses.length
                      : courses.filter((c) => c.topic === t).length}
                  </span>
                </button>
              ))}
              <button
                className="saved-filter"
                aria-pressed={onlySaved}
                onClick={() => setOnlySaved(!onlySaved)}
              >
                <Bookmark
                  size={15}
                  fill={onlySaved ? 'currentColor' : 'none'}
                />{' '}
                {onlySaved ? 'Show all' : 'Saved'} <span>{saved.length}</span>
              </button>
            </div>
            <div>
              <div className="sr" aria-live="polite">
                {filtered.length} courses found
              </div>
              <div className={'course-grid' + (compact ? ' compact' : '')}>
                {filtered.map((c) => (
                  <article className="course" key={c.id}>
                    <button
                      className={`course-art ${c.tint}`}
                      aria-label={`View ${c.title}`}
                      onClick={() => setSelected(c)}
                    >
                      <span className="art-label">{c.topic}</span>
                      <CourseArt id={c.id} paused={!!selected || !!request} />
                      <span className="art-footer">
                        <ArrowUpRight size={20} />
                      </span>
                    </button>
                    <div className="course-body">
                      <div className="course-meta">
                        <span>{c.provider}</span>
                        <button
                          aria-label={`${saved.includes(c.id) ? 'Unsave' : 'Save'} ${c.title}`}
                          aria-pressed={saved.includes(c.id)}
                          onClick={() => toggleSave(c.id)}
                        >
                          <Bookmark
                            size={17}
                            fill={
                              saved.includes(c.id) ? 'currentColor' : 'none'
                            }
                          />
                        </button>
                      </div>
                      <button
                        className="title-button"
                        onClick={() => setSelected(c)}
                      >
                        <h3>{c.title}</h3>
                      </button>
                      <p>{c.description}</p>
                      <div className="course-bottom">
                        <span className="level">{c.level}</span>
                        <span>
                          <Clock3 size={12} /> ~{c.hours}h
                        </span>
                        {done.includes(c.id) && (
                          <Check size={15} aria-label="Completed" />
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              {!filtered.length && (
                <div className="empty">
                  <Search size={30} />
                  <h3>
                    {onlySaved ? 'Your shelf is quiet.' : 'No courses found.'}
                  </h3>
                  <p>
                    {onlySaved
                      ? 'Save a course with the bookmark button to keep it here.'
                      : 'Try a provider, a topic, or a shorter search.'}
                  </p>
                  <button
                    className="button"
                    onClick={() => {
                      setOnlySaved(false)
                      setTopic('All courses')
                      setQuery('')
                    }}
                  >
                    Show all courses <ArrowRight size={16} />
                  </button>
                </div>
              )}
              <p className="estimate-note">
                Hours are our study estimates, including practice. Course access
                is free. Optional certificates, APIs and compute can cost extra.
                Open a course for details.
              </p>
            </div>
          </div>
        </section>
        <section id="paths" className="path-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>Study paths</h2>
              </div>
              <p>Choose a project and set your hours per week.</p>
            </div>
            <div
              className="path-tabs"
              role="group"
              aria-label="Choose a learning path"
            >
              {paths.map((p, i) => (
                <button
                  key={p.id}
                  className={activePath.id === p.id ? 'active' : ''}
                  aria-pressed={activePath.id === p.id}
                  onClick={() => choosePath(p.id)}
                >
                  <span>0{i + 1}</span>
                  {p.name}
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </div>
            <div className="path-summary">
              <div>
                <h3>{activePath.short}</h3>
                <p>{activePath.description}</p>
              </div>
              <div className="pace">
                <span>Hours / week</span>
                <button
                  aria-label="Fewer hours per week"
                  disabled={hours <= 2}
                  onClick={() => setHours((h) => h - 2)}
                >
                  <Minus size={15} />
                </button>
                <b>{hours}</b>
                <button
                  aria-label="More hours per week"
                  disabled={hours >= 20}
                  onClick={() => setHours((h) => h + 2)}
                >
                  <Plus size={15} />
                </button>
                <span>~{Math.ceil(routeHours / hours)} weeks</span>
              </div>
            </div>
            <Trail
              route={route}
              done={done}
              open={setSelected}
              toggleDone={toggleDone}
            />
            <details className="schedule">
              <summary>
                Weekly schedule · {Math.ceil(routeHours / hours)} weeks{' '}
                <Plus size={18} />
              </summary>
              {schedule(route, hours)
                .split('\n')
                .map((line) => (
                  <p key={line}>{line.slice(2)}</p>
                ))}
            </details>
            <div className="project">
              <div>
                <span className="eyebrow">Final project</span>
                <p>{activePath.project}</p>
              </div>
              <div className="project-actions">
                <span>{progress} of 4 courses completed</span>
                <button
                  className="button primary"
                  onClick={() =>
                    unlocked ? exportPlan() : setRequest('download')
                  }
                >
                  {unlocked ? (
                    <>
                      Download your plan <Download size={17} />
                    </>
                  ) : (
                    <>
                      Unlock your plan <LockKeyhole size={17} />
                    </>
                  )}
                </button>
                <button className="share-button" onClick={share}>
                  Copy path link <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
            <p className="path-note">
              Your progress stays in this browser. Download your plan to keep a
              copy.
            </p>
          </div>
        </section>
        <section id="faq" className="faq wrap">
          <h2>FAQ</h2>
          <div>
            {[
              [
                'How do I unlock the library?',
                'Paste a link to a post by @morpphhhaw on X, follow the account and confirm. This browser remembers your access to all 14 course links and downloads. Your link stays on this device.',
              ],
              [
                'Is every course really free?',
                'All listed learning material is available for free from the original provider. Some exercises use paid APIs or compute, and some platforms sell optional certificates. Each course has an access note so you can check before starting.',
              ],
              [
                'Where should I start?',
                'If you are new to Python, choose Starting from zero. If you already code and want to build with language models, try Agent builder. ML engineer assumes you can already work in Python.',
              ],
              [
                'Are these official career roadmaps?',
                'The paths and time estimates are independent recommendations by Afterhours. The courses belong to their original providers. Finish at your own pace and adapt the projects to your interests.',
              ],
              [
                'Can I take my plan somewhere else?',
                'Yes. Download your plan as Markdown with the course links, prerequisites, project and completion marks. You can paste it into your notes or give it to an AI tutor.',
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={17} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <a href="#" className="brand" aria-label="Afterhours home">
          <span aria-hidden="true" className="brand-icon" /> Afterhours
        </a>
        <span>Free learning materials from the original providers.</span>
        <a
          href="https://github.com/metamorphicc/afterhours-ai"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} /> Source
        </a>
        <small>Sources checked {checked}</small>
      </footer>
      {storageError && (
        <p className="storage-error" role="status">
          Browser storage is unavailable. Download your plan to keep your
          progress.
        </p>
      )}
      <div className="toast" role="status" aria-live="polite">
        {message && (
          <span>
            <Check size={16} />
            {message}
          </span>
        )}
      </div>
      <dialog
        aria-label="Course details"
        ref={dialog}
        onCancel={() => setSelected(null)}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null)
        }}
      >
        {selected && (
          <>
            <button
              className="close-dialog"
              aria-label="Close course details"
              onClick={() => setSelected(null)}
            >
              <X size={21} />
            </button>
            <div className={`detail-art ${selected.tint}`}>
              <CourseArt id={selected.id} paused={!!request} />
            </div>
            <div className="detail-body">
              <span className="eyebrow">
                {selected.provider} / {selected.topic}
              </span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <dl>
                <dt>You’ll work toward</dt>
                <dd>{selected.outcome}</dd>
                <dt>Bring with you</dt>
                <dd>{selected.prerequisites}</dd>
                <dt>The access details</dt>
                <dd>{selected.catch}</dd>
                <dt>Your time</dt>
                <dd>
                  About {selected.hours} hours including practice, estimated by
                  Afterhours. {selected.format}.
                </dd>
              </dl>
              <div className="detail-actions">
                {unlocked ? (
                  <a
                    className="button primary"
                    href={selected.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open course <ArrowUpRight size={18} />
                  </a>
                ) : (
                  <button
                    className="button primary"
                    onClick={() => setRequest('course')}
                  >
                    <LockKeyhole size={16} />
                    Unlock course
                  </button>
                )}
                <button
                  className="button"
                  onClick={() => toggleSave(selected.id)}
                >
                  <Bookmark size={17} />
                  {saved.includes(selected.id) ? 'Saved' : 'Save course'}
                </button>
              </div>
              <small>Original provider link · checked {checked}</small>
            </div>
          </>
        )}
      </dialog>
      {request && <Access cancel={() => setRequest(null)} finish={unlock} />}
    </>
  )
}
export default App
