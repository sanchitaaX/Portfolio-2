import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import { Tilt, TiltContent } from '@animate-ui/react/primitives/effects/tilt'
import { about, identity, person } from '../data'
import { Heading, Spider } from './Bits'

function Word({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return <motion.span style={{ opacity }}>{text} </motion.span>
}

// The intro inks itself in word by word as it scrolls up the screen.
// Custom: Animate UI has no scroll-linked text reveal, only time-based ones.
function Reveal({ text }: { text: string }) {
  const line = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p className="about-lede" ref={line}>
      {words.map((word, i) => (
        <Word key={i} text={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

const college = about.education[0]

export function About() {
  const [scanned, setScanned] = useState(false)

  return (
    <section className="section about" id="about">
      {/* the pass swings in on its lanyard like a pendulum, gets scanned, then stamped */}
      <motion.div
        className="badge-hang"
        initial={{ rotate: -15 }}
        whileInView={{ rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 34, damping: 2.6 }}
      >
        <span className="badge-strap" aria-hidden="true" />
        <Tilt maxTilt={9}>
          <TiltContent className="badge">
            {/* Animate UI's glint, crossing the laminate whenever the pass is hovered */}
            <Shine enableOnHover color="#fff" opacity={0.5} duration={900}>
              <div className="badge-top">
                <Spider />
                <p>
                  <strong>Secret identity</strong>
                  <span>Issued by The Daily Commit</span>
                </p>
              </div>

              {/* Custom: a scanner bar sweeps down and swaps the mask for the face. One CSS
                  variable drives both the bar and the mask's clip, so they cannot drift. */}
              <motion.div
                className="badge-photo"
                initial={{ '--scan': '0%' }}
                whileInView={{ '--scan': '100%' }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ duration: 1.7, delay: 0.8, ease: [0.6, 0, 0.3, 1] }}
                onAnimationComplete={() => setScanned(true)}
              >
                <img
                  src={identity.src}
                  alt={`Portrait of ${person.first} ${person.last}`}
                  loading="lazy"
                  style={{ objectPosition: identity.face }}
                />
                <span className="badge-mask" aria-hidden="true" />
                {!scanned && <span className="badge-scan" aria-hidden="true" />}
                <span className="badge-status" data-ok={scanned} aria-hidden="true">
                  {scanned ? 'Identity confirmed' : 'Scanning'}
                </span>
                <motion.span
                  className="stamp"
                  aria-hidden="true"
                  initial={{ scale: 2.6, opacity: 0, rotate: -30 }}
                  animate={scanned ? { scale: 1, opacity: 1, rotate: -12 } : undefined}
                  transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.25 }}
                >
                  Unmasked
                </motion.span>
              </motion.div>

              <dl className="badge-fields">
                <dt>Name</dt>
                <dd>
                  {person.first} {person.last}
                </dd>
                <dt>Alias</dt>
                <dd>Friendly neighbourhood developer</dd>
                <dt>Base</dt>
                <dd>{person.location}</dd>
                <dt>Studies</dt>
                <dd>
                  {college.what}, {college.years}
                </dd>
                <dt>Speaks</dt>
                <dd>{about.speaks.join(', ')}</dd>
              </dl>

              <p className="badge-foot">
                <span className="badge-bars" aria-hidden="true" />
                {person.github.replace('https://', '')}
              </p>
            </Shine>
          </TiltContent>
        </Tilt>
      </motion.div>

      <div className="about-copy">
        <Heading eyebrow="Behind the mask" text={`${person.first} ${person.last}.`} left />
        <Reveal text={about.intro} />
        <p>{about.training}</p>
        <p>{about.field}</p>

        <motion.blockquote
          className="about-quote"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
        >
          {about.quote}
        </motion.blockquote>

        <ol className="timeline">
          {about.education.map((step) => (
            <li key={step.years}>
              <span className="timeline-years">{step.years}</span>
              <strong>{step.what}</strong>
              <span>{step.where}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
