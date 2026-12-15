import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { SplittingText } from '@animate-ui/react/primitives/texts/splitting'

/** Small spider mark, used as a bullet, separator and scroll marker. */
export function Spider({ className = 'spider' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="32" cy="23" rx="5" ry="7" />
        <path d="M32 29c8 6 9 16 0 28-9-12-8-22 0-28z" />
        <g fill="none">
          <path d="M28 21 17 15 12 3M36 21l11-6 5-12" />
          <path d="M27 25 13 24 5 14M37 25l14-1 8-10" />
          <path d="M27 30 14 36 8 51M37 30l13 6 6 15" />
          <path d="M29 34 21 46l-2 13M35 34l8 12 2 13" />
        </g>
      </g>
    </svg>
  )
}

/** Section heading: red label, italic title whose letters spring up, red bar that draws in. */
export function Heading({ eyebrow, text, left = false }: { eyebrow: string; text: string; left?: boolean }) {
  return (
    <header className={`head${left ? ' head-left' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display">
        <SplittingText
          text={text}
          inView
          inViewOnce
          inViewMargin="0px 0px -12% 0px"
          initial={{ y: '85%', opacity: 0, rotate: 7 }}
          animate={{ y: '0%', opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 17 }}
          stagger={0.035}
        />
      </h2>
      <motion.span
        className="head-bar"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.7, 0, 0.2, 1] }}
      />
    </header>
  )
}

/** Spidey lowers himself from the top edge of a section as it scrolls into view. */
export function Hanger({ side }: { side: 'left' | 'right' }) {
  const slot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: slot, offset: ['start end', 'start 0.3'] })
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ['-100%', '0%']), { stiffness: 80, damping: 13 })
  return (
    <div className={`hanger hanger-${side}`} ref={slot} aria-hidden="true">
      <motion.div style={{ y }}>
        <img src="/img/spidey-hang.png" alt="" width="340" height="734" loading="lazy" />
      </motion.div>
    </div>
  )
}
