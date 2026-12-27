import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Link2,
  LockKeyhole,
  X,
} from 'lucide-react'
import { courses } from './data'
import './access.css'

export const creator = 'morpphhhaw'
export const profile = 'https://x.com/' + creator
export const accessKey = 'afterhours-access-' + creator + '-v1'
export function hasAccess() {
  try {
    return localStorage.getItem(accessKey) === 'yes'
  } catch {
    return false
  }
}
function valid(value: string) {
  try {
    const link = value.trim()
    const u = new URL(/^https:\/\//i.test(link) ? link : 'https://' + link)
    return (
      u.protocol === 'https:' &&
      !u.username &&
      !u.password &&
      !u.port &&
      /^(www\.|mobile\.)?(x|twitter)\.com$/.test(u.hostname) &&
      new RegExp(
        '^/' + creator + '/status/[0-9]{1,20}(/(photo|video)/[0-9]+)?/?$',
        'i',
      ).test(u.pathname)
    )
  } catch {
    return false
  }
}

export function Access({
  cancel,
  finish,
}: {
  cancel: () => void
  finish: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState('')
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    ref.current?.querySelector('h2')?.focus({ preventScroll: true })
  }, [step])
  async function paste() {
    try {
      setValue(await navigator.clipboard.readText())
      setError('')
    } catch {
      setError('Paste the link directly into the field.')
      field.current?.focus()
    }
  }
  return (
    <dialog
      className="access"
      ref={ref}
      aria-labelledby="gate-title"
      onCancel={cancel}
      onClick={(e) => {
        if (e.currentTarget === e.target) cancel()
      }}
    >
      <div className="access-body">
        <img src="./morph.jpg" width="56" height="56" alt="" />
        <button
          className="dismiss"
          aria-label="Close unlock window"
          onClick={cancel}
        >
          <X size={20} />
        </button>
        <div className="steps">
          STEP {step} OF 3{' '}
          {[1, 2, 3].map((n) => (
            <i key={n} className={n <= step ? 'reached' : ''} />
          ))}
        </div>
        {step === 1 ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!valid(value)) {
                setError(`Copy the full link to a post by @${creator} on X.`)
                field.current?.focus()
                return
              }
              setError('')
              setStep(2)
            }}
          >
            <h2 tabIndex={-1} id="gate-title">
              Paste the X post link
            </h2>
            <p>
              On a post by{' '}
              <a href={profile} target="_blank" rel="noreferrer">
                @{creator}
              </a>
              , tap <strong>Share</strong>, then <strong>Copy link</strong>.
              Next, follow Morph on X.
            </p>
            <div className="post-link">
              <Link2 size={18} />
              <input
                ref={field}
                type="text"
                inputMode="url"
                aria-label="X post link"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={!!error}
                placeholder="https://x.com/…/status/…"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value)
                  setError('')
                }}
              />
              <button type="button" onClick={paste}>
                Paste
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
            <button type="submit" className="advance">
              Continue <ArrowRight size={18} />
            </button>
          </form>
        ) : step === 2 ? (
          <>
            <h2 id="gate-title" tabIndex={-1}>
              Follow Morph on X
            </h2>
            <p>
              Open X, follow <strong>@{creator}</strong>, then come back to this
              tab to confirm.
            </p>
            <a
              href={'https://x.com/intent/follow?screen_name=' + creator}
              target="_blank"
              rel="noreferrer"
              className="advance"
              onClick={() => setStep(3)}
            >
              Follow @{creator} <ArrowUpRight size={18} />
            </a>
            <button className="subaction" onClick={() => setStep(3)}>
              I already follow Morph
            </button>
          </>
        ) : (
          <>
            <h2 id="gate-title" tabIndex={-1}>
              Confirm your follow
            </h2>
            <p>
              Afterhours uses your confirmation. Access is saved on this
              browser.
            </p>
            <label className="attest">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
              />
              I follow @{creator} on X
            </label>
            <button className="advance" disabled={!confirmed} onClick={finish}>
              Unlock all {courses.length} courses <Check size={18} />
            </button>
            <button className="subaction" onClick={() => setStep(2)}>
              Back to X profile
            </button>
          </>
        )}
        <small>
          <LockKeyhole size={13} />
          One unlock for all courses and study plans
        </small>
      </div>
    </dialog>
  )
}
