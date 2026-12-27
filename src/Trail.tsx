import { memo } from 'react'
import { Check, ChevronLeft, ChevronRight, Flag } from 'lucide-react'
import { paths, type Course } from './data'

function scenery() {
  let seed = 68
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const range = (n: number) => Array.from({ length: n }, (_, i) => i)
  const ridges = [
    [
      286, 266, 235, 239, 196, 202, 162, 183, 173, 199, 168, 166, 144, 177, 150,
      182, 154, 179, 187, 209, 221,
    ],
    [
      342, 318, 300, 267, 254, 233, 251, 210, 220, 227, 203, 183, 174, 157, 120,
      143, 147, 180, 185, 225, 230,
    ],
    [
      412, 390, 376, 365, 345, 330, 302, 291, 264, 228, 202, 180, 133, 95, 123,
      166, 189, 207, 237, 259, 283,
    ],
    [
      409, 395, 381, 344, 330, 311, 305, 308, 294, 288, 277, 241, 231, 214, 220,
      234, 258, 283, 298, 331, 357,
    ],
    [
      447, 426, 407, 391, 370, 356, 328, 339, 346, 352, 342, 334, 315, 307, 292,
      294, 285, 282, 271, 267, 291,
    ],
    [
      451, 438, 425, 406, 400, 384, 395, 386, 398, 406, 394, 412, 396, 391, 363,
      356, 336, 355, 345, 329, 317,
    ],
  ]
  const tree = (x: number, y: number, h: number) => {
    let line = 'M' + x + ' ' + (y - h)
    const side = range(6).map((i) => [
      (i + 2) / 8,
      ((i + 2) / 8) * h * (0.13 + 0.07 * rand()),
    ])
    for (const [t, w] of side)
      line += ' L' + (x + w) + ' ' + (y - h + t * h) + ' l' + -w * 0.54 + ' -2'
    line +=
      'L' +
      (x + 0.027 * h) +
      ' ' +
      (y - 0.1 * h) +
      'v' +
      0.15 * h +
      'h' +
      -0.058 * h +
      'v' +
      -0.15 * h
    for (const [t, w] of side.reverse())
      line += ' L' + (x - w) + ' ' + (y - h + t * h) + ' l' + w * 0.61 + ' 0'
    return line + 'Z'
  }
  const colors = [
    '#e3d6b9',
    '#bfc1a6',
    '#9da892',
    '#657e71',
    '#355850',
    '#1e3734',
  ]
  return (
    <svg className="scenery" viewBox="0 0 720 470" aria-hidden="true">
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#f85829" />
          <stop offset="1" stopColor="#ffac59" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".18" stopColor="white" />
          <stop offset=".88" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="cut">
          <path
            fill="url(#edge)"
            d="M0 0H720V390Q590 448 496 428T275 450Q112 455 0 407Z"
          />
        </mask>
        <pattern id="ink" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".8" fill="#152720" opacity=".38" />
        </pattern>
      </defs>
      <g mask="url(#cut)">
        <g className="solar">
          <circle cx="427" cy="162" r="141" fill="url(#sunset)" />
          {range(6).map((i) => (
            <circle
              key={i}
              cx="427"
              cy="162"
              r={146 + i * 6}
              stroke="#e46637"
              fill="none"
              strokeOpacity={0.38 - i * 0.05}
              strokeDasharray="1 4"
            />
          ))}
        </g>
        {[
          [245, 92, 115],
          [175, 133, 160],
          [509, 102, 142],
          [539, 67, 84],
          [77, 190, 128],
          [268, 126, 60],
        ].map(([x, y, w], i) => (
          <g key={i} fill="#f8f3e8">
            <path
              d={`M${x} ${y}q${w / 8} -3 ${w / 4} -4 q8 -8 19 -6 q12 -18 28 -3 q14 -3 23 6 L${x + w} ${y}Z`}
            />
            <path d={`M${x - 10} ${y + 6}h${w * 0.86}l-20 1z`} />
          </g>
        ))}
        {ridges.map((points, i) => {
          const sample = (x: number) => {
            const a = x / 36,
              k = Math.min(19, Math.floor(a))
            return points[k] + (a - k) * (points[k + 1] - points[k])
          }
          const profile = range(720).map(
            (x) =>
              sample(x) +
              Math.sin(x * 0.17 + i) * 2 +
              Math.sin(x * 0.375) * 1.3 +
              (rand() - 0.5) * 5,
          )
          const d =
            'M0 490 ' +
            profile.map((y, x) => 'L' + x + ' ' + y.toFixed(1)).join('') +
            ' V490Z'
          return (
            <g key={i} fill={colors[i]}>
              <path d={d} />
              <path d={d} fill="url(#ink)" />
              {i === 2 && (
                <g>
                  <path
                    fill="#49675d"
                    d="M468 94L453 171L440 188L446 164L411 213L368 233L436 128Z M471 98L481 160L510 190L513 178L568 217L529 171L505 123Z"
                  />
                  <path
                    fill="#f5e4bd"
                    d="M468 94L427 133L445 125L435 150L459 124L456 140L470 109L486 136L480 119L511 146L502 127Z"
                  />
                  {range(360).map((j) => {
                    const x = 270 + rand() * 380,
                      y = profile[Math.floor(x)] + rand() * 95
                    return (
                      <path
                        key={j}
                        stroke="#293b32"
                        opacity={rand() * 0.45}
                        d={`M${x} ${y}l${(x - 468) * 0.09} ${rand() * 15}`}
                      />
                    )
                  })}
                </g>
              )}
              {i >= 3 && (
                <path
                  d={range(240)
                    .map(() => {
                      let x = Math.floor(rand() * 720)
                      return tree(
                        x,
                        profile[x] + 3,
                        5 +
                          Math.pow(rand(), 3) *
                            (i === 3 ? 17 : i === 4 ? 38 : 85),
                      )
                    })
                    .join(' ')}
                />
              )}
            </g>
          )
        })}
        <g fill="#203634">
          {[
            [115, 419, 113],
            [132, 417, 66],
            [64, 410, 171],
            [632, 398, 146],
            [664, 397, 176],
            [583, 406, 83],
            [304, 439, 60],
          ].map(([x, y, h], i) => (
            <path key={i} d={tree(x, y, h)} />
          ))}
        </g>
        {range(11).map((i) => (
          <path
            key={i}
            transform={`translate(${148 + rand() * 129} ${48 + rand() * 95}) rotate(${rand() * 55 - 22}) scale(${0.35 + rand() * 0.6})`}
            d="M-14 -4Q-4 -5 0 2Q5 -4 13 -2Q4 0 0 6Q-5 -2 -14 -4"
            fill="#283634"
          />
        ))}
      </g>
    </svg>
  )
}
const Landscape = memo(scenery)
export function Trail({
  route,
  active,
  done,
  open,
  choose,
}: {
  route: Course[]
  active: string
  done: string[]
  open: (c: Course) => void
  choose: (id: string) => void
}) {
  const n = paths.findIndex((p) => p.id === active)
  const step = (delta: number) =>
    choose(paths[(n + delta + paths.length) % paths.length].id)
  return (
    <div className={'trail ' + active}>
      <div
        className="picture"
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty(
            '--tilt',
            ((e.clientX - b.left) / b.width - 0.5) * 17 + 'px',
          )
        }}
        onPointerLeave={(e) =>
          e.currentTarget.style.setProperty('--tilt', '0px')
        }
      >
        <Landscape />
        <svg className="road" viewBox="0 0 720 470" aria-hidden="true">
          <path
            key={active}
            d={
              [
                'M147 384C262 360 148 340 251 314 S442 321 394 272 S295 246 335 211 S469 190 468 95',
                'M575 377 Q610 320 470 311 T300 271 Q260 236 411 213 T468 95',
                'M190 359 Q210 318 354 328 T493 264 Q460 240 407 236 T365 188 Q380 162 421 155 T468 95',
              ][n]
            }
          />
        </svg>
        {route.map((c, i) => (
          <button
            key={c.id}
            className={'pin p' + i}
            onClick={() => open(c)}
            aria-label={'Step ' + (i + 1) + ' · ' + c.title}
          >
            <b>
              {done.includes(c.id) ? (
                <Check size={18} />
              ) : i === 3 ? (
                <Flag size={17} fill="currentColor" />
              ) : (
                i + 1
              )}
            </b>
            <span>{c.title}</span>
          </button>
        ))}
      </div>
      <div className="switch">
        <button aria-label="Previous path" onClick={() => step(-1)}>
          <ChevronLeft size={17} />
        </button>
        <a aria-live="polite" href="#paths">
          {paths[n].name} <small>{n + 1} / 3</small>
        </a>
        <button aria-label="Next path" onClick={() => step(1)}>
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}
