import { motion } from 'motion/react'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { person } from '../data'
import { Hanger, Heading, Spider } from './Bits'
import { Button } from './Button'

const socials = [
  { name: 'GitHub', handle: 'sanchitaaX', href: person.github },
  { name: 'LinkedIn', handle: 'Sanchita Vinchu', href: person.linkedin },
  { name: 'Instagram', handle: '@sanchitaa9__', href: person.instagram },
  { name: 'WhatsApp', handle: 'Send a message', href: person.whatsapp },
]

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <Hanger side="left" />
      <Heading eyebrow="Get in touch" text="Contact." />

      <div className="contact-grid">
        <div>
          <p className="contact-pitch">Got an idea? Let's build it.</p>
          <p className="contact-note">
            Open to internships, collaborations and cool projects. Send a message, or find me on any
            of these.
          </p>
          <Magnetic className="magnet" strength={0.3} range={110}>
            <Button href={`mailto:${person.email}`} icon="mail">
              {person.email}
            </Button>
          </Magnetic>
        </div>

        <ul className="links">
          {socials.map((social, i) => (
            <motion.li
              key={social.name}
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <a href={social.href} target="_blank" rel="noreferrer">
                <span className="links-name">
                  <Spider />
                  {social.name}
                </span>
                <span className="links-handle">{social.handle}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
