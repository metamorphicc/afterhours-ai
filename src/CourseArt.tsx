import { useEffect, useRef } from 'react'

export function CourseArt({
  id,
  paused = false,
}: {
  id: string
  paused?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const movie = ref.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => {
      if (!visible || document.hidden || paused || reduce.matches) {
        movie.pause()
        return
      }
      if (!movie.hasAttribute('src')) movie.src = './loops/' + id + '.mp4'
      movie.play().catch(() => {
        /* The poster remains available when playback is blocked. */
      })
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(movie)
    reduce.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      reduce.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      movie.pause()
    }
  }, [id, paused])
  return (
    <video
      key={id}
      ref={ref}
      className="art"
      poster={'./loops/' + id + '.webp'}
      muted
      playsInline
      loop
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
    />
  )
}
