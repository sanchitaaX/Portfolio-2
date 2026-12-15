import type { ReactNode } from 'react'
import { RippleButton, RippleButtonRipples } from '@animate-ui/react/primitives/buttons/ripple'
import { Shine } from '@animate-ui/react/primitives/effects/shine'

// [viewBox size, path, filled?, direction the icon travels on hover]
const icons = {
  arrow: [24, 'M4 12h15M13 6l6 6-6 6', false, [1, 0]],
  out: [24, 'M7 17 17 7M8 7h9v9', false, [1, -1]],
  down: [24, 'M12 3v12M6.5 10 12 15.5 17.5 10M5 20h14', false, [0, 1]],
  mail: [24, 'M3 6h18v12H3zM3 7l9 7 9-7', false, [1, 0]],
  // Spider-Man's lenses
  eyes: [24, 'M1.5 8c5-.8 8.2 1.6 9.5 7-4.6.6-8.4-2-9.5-7zM22.5 8c-5-.8-8.2 1.6-9.5 7 4.6.6 8.4-2 9.5-7z', true, [0, 0]],
  github: [
    16,
    'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z',
    true,
    [0, -1],
  ],
} as const

type Props = {
  children: ReactNode
  variant?: 'red' | 'ghost' | 'ink' | 'mask'
  icon?: keyof typeof icons
  /** A glint crosses the button every few seconds. For the one primary action on a screen. */
  shine?: boolean
  /** Link target. Without it this renders a real <button>. */
  href?: string
  external?: boolean
  /** File name to save the link as. */
  download?: string
  onClick?: () => void
  pressed?: boolean
}

// A skewed comic-panel slab with a hard offset shadow: it lifts off the page on hover while
// the opposite colour wipes across, and presses flat on click. The ripple and the glint are
// Animate UI's; the slab itself is CSS (see .btn in index.css).
export function Button({ children, variant = 'red', icon, shine, href, external, download, onClick, pressed }: Props) {
  const Tag = href ? 'a' : 'button'
  const face = shine ? (
    <Shine className="btn-face" style={{ position: 'absolute' }} color="#fff" opacity={0.4} loop loopDelay={2600} delay={1800}>
      <RippleButtonRipples />
    </Shine>
  ) : (
    <span className="btn-face">
      <RippleButtonRipples />
    </span>
  )

  let mark: ReactNode = null
  let filled = false
  if (icon) {
    const [size, path, , [dx, dy]] = icons[icon]
    filled = icons[icon][2]
    const svg = (
      <svg viewBox={`0 0 ${size} ${size}`} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}>
        <path d={path} />
      </svg>
    )
    // two copies on a conveyor: one leaves the way it points, its twin arrives behind it
    mark = (
      <span className="btn-icon" data-icon={icon} style={{ '--dx': dx, '--dy': dy } as React.CSSProperties} aria-hidden="true">
        {svg}
        {(dx !== 0 || dy !== 0) && svg}
      </span>
    )
  }

  return (
    <RippleButton asChild tapScale={0.97} style={{ overflow: 'visible' }}>
      <Tag
        className={`btn btn-${variant}`}
        {...(href
          ? { href, download, ...(external ? { target: '_blank', rel: 'noreferrer' } : {}) }
          : { type: 'button', onClick, 'aria-pressed': pressed })}
      >
        {face}
        {/* logos lead the label, arrows trail it */}
        {filled && mark}
        {children}
        {!filled && mark}
      </Tag>
    </RippleButton>
  )
}
