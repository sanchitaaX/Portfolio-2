import { useState } from 'react'
import { motion } from 'motion/react'
import { skills } from '../data'
import { web, type Pt } from '../web'
import { Hanger, Heading, Spider } from './Bits'

// The web is drawn on a 1200 × 760 board; chips sit on its spokes.
const W = 1200
const H = 760
const C: Pt = [W / 2, H / 2]
const reach = (deg: number, f = 1): Pt => {
  const a = (deg * Math.PI) / 180
  return [C[0] + 570 * f * Math.cos(a), C[1] + 350 * f * Math.sin(a)]
}
const angles = Array.from({ length: 16 }, (_, i) => i * 22.5)
const rings = [0.2, 0.36, 0.52, 0.68, 0.84, 1].map(
  (ring) => web({ center: C, angles, edge: (deg) => reach(deg), rings: [ring], closed: true }).threads,
)

// Chip seats inside one quadrant: [spoke angle from horizontal, distance along the spoke].
// ponytail: seats for 2 to 7 skills per group; add seats (or a 5th ring) if a group grows.
const seats: [number, number][] = [
  [67.5, 0.45],
  [67.5, 0.7],
  [67.5, 0.95],
  [45, 0.7],
  [45, 0.95],
  [22.5, 0.6],
  [22.5, 0.95],
]

/** Groups fill the quadrants in reading order: top-left, top-right, bottom-left, bottom-right. */
function seat(quadrant: number, i: number, count: number): Pt {
  const [deg, f] = seats[Math.round((i * (seats.length - 1)) / (count - 1))]
  const [x, y] = reach(deg, f)
  return [quadrant % 2 ? x : W - x, quadrant > 1 ? y : H - y]
}

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, delay, ease: 'easeOut' as const },
  }),
}

export function Skills() {
  // the chip under the pointer gets a fresh strand shot at it from the centre
  const [hit, setHit] = useState<Pt | null>(null)

  return (
    <section className="section skills" id="skills">
      <Hanger side="right" />
      <Heading eyebrow="Arsenal & expertise" text="Technical skills." />

      <div className="webmap">
        <motion.svg
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.3 }}
        >
          {angles.map((deg, i) => {
            const [x, y] = reach(deg)
            return <motion.line key={deg} x1={C[0]} y1={C[1]} x2={x} y2={y} variants={draw} custom={i * 0.02} />
          })}
          {rings.map((d, i) => (
            <motion.path key={i} d={d} variants={draw} custom={0.3 + i * 0.12} />
          ))}
          {hit && (
            <motion.line
              key={hit.join()}
              className="webmap-strand"
              x1={C[0]}
              y1={C[1]}
              x2={hit[0]}
              y2={hit[1]}
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          )}
        </motion.svg>

        <div className="webmap-core" aria-hidden="true">
          <Spider />
        </div>

        {skills.map((group, q) => (
          <div className="webmap-group" data-q={q} key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item, i) => {
                const [x, y] = seat(q, i, group.items.length)
                return (
                  <motion.li
                    key={item}
                    style={{ '--x': `${(x / W) * 100}%`, '--y': `${(y / H) * 100}%` } as React.CSSProperties}
                    onPointerEnter={() => setHit([x, y])}
                    onPointerLeave={() => setHit(null)}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.5 + i * 0.07 }}
                  >
                    {item}
                  </motion.li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
