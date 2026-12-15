import { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { SplittingText } from '@animate-ui/react/primitives/texts/splitting'
import { identity, person } from '../data'
import { Button } from './Button'

const letterIn = { y: '110%', skewX: -14 }
const letterRest = { y: '0%', skewX: 0 }
const letterEase = { duration: 0.9, ease: [0.2, 0.9, 0.2, 1] as const }
const webIn = { type: 'spring', stiffness: 70, damping: 13 } as const

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [unmasked, setUnmasked] = useState(false)

  // Pointer position inside the stage, and the radius of the hole in the mask.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const radius = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })
  const sr = useSpring(radius, { stiffness: 90, damping: 20 })
  const hole = useTransform(sr, (v) => Math.max(0, v))
  const core = useTransform(hole, (v) => v * 0.62)
  const mask = useMotionTemplate`radial-gradient(circle at ${sx}px ${sy}px, transparent 0, transparent ${core}px, #000 ${hole}px)`
  const lensSize = useTransform(hole, (v) => v * 2)
  const lensOpacity = useTransform(hole, [0, 40, 420, 700], [0, 1, 1, 0])

  function follow(e: React.PointerEvent) {
    const box = stage.current?.getBoundingClientRect()
    if (!box || unmasked) return
    x.set(e.clientX - box.left)
    y.set(e.clientY - box.top)
    radius.set(box.height * 0.2)
  }

  function rest() {
    if (!unmasked) radius.set(0)
  }

  function toggleMask() {
    const box = stage.current?.getBoundingClientRect()
    if (!box) return
    if (unmasked) {
      radius.set(0)
    } else {
      // open from the face outward
      x.jump(box.width * 0.5)
      y.jump(box.height * 0.39)
      radius.set(box.width * 0.75)
    }
    setUnmasked(!unmasked)
  }

  return (
    <section
      className="hero"
      id="top"
      onPointerMove={follow}
      onPointerDown={follow}
      onPointerLeave={rest}
      onPointerCancel={rest}
    >
      <motion.div
        className="stage"
        ref={stage}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}
      >
        <div className="identity" style={{ background: identity.backdrop }} aria-hidden="true">
          <img
            src={identity.src}
            alt=""
            style={{ left: identity.left, top: identity.top, width: identity.width }}
          />
        </div>
        <motion.img
          className="stage-top"
          src="/img/spidey.jpg"
          alt="Spider-Man. Move over the mask to see who is under it."
          width="1600"
          height="893"
          draggable={false}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        />
        <motion.div
          className="lens"
          aria-hidden="true"
          style={{ left: sx, top: sy, width: lensSize, height: lensSize, opacity: lensOpacity }}
        />
      </motion.div>

      <motion.div
        className="hero-web hero-web-tl"
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...webIn, delay: 0.5 }}
      />
      <motion.div
        className="hero-web hero-web-br"
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...webIn, delay: 0.7 }}
      />

      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Your friendly neighborhood developer
        </motion.p>

        <h1 className="hero-name">
          <SplittingText
            className="hero-name-line"
            text={person.first}
            initial={letterIn}
            animate={letterRest}
            transition={letterEase}
            stagger={0.05}
            delay={300}
          />
          <SplittingText
            className="hero-name-line"
            text={`${person.last}.`}
            initial={letterIn}
            animate={letterRest}
            transition={letterEase}
            stagger={0.05}
            delay={520}
          />
        </h1>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          <Button href="#projects" icon="arrow" shine>
            Explore projects
          </Button>
          <Button href={person.resume} variant="ghost" icon="down" download="Sanchita-Vinchu-Resume.pdf">
            Résumé
          </Button>
          <Button href={person.github} variant="ink" icon="github" external>
            GitHub
          </Button>
          <div style={{ flexBasis: '100%' }}>
            <Button variant="mask" icon="eyes" onClick={toggleMask} pressed={unmasked}>
              {unmasked ? 'Mask up' : 'Unmask'}
            </Button>
          </div>
        </motion.div>

        <motion.p
          className="hero-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.5 }}
        >
          Move over the mask to see who's under it.
        </motion.p>
      </div>
    </section>
  )
}
