import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Tilt, TiltContent } from '@animate-ui/react/primitives/effects/tilt'
import { person, projects, type Project } from '../data'
import { Heading, Spider } from './Bits'
import { Button } from './Button'

// Cards pin under the nav and stack like a pile of comics; each one shrinks
// a little as the next slides over it.
function Issue({ project, index, progress }: {
  project: Project
  index: number
  progress: MotionValue<number>
}) {
  const behind = projects.length - 1 - index
  const scale = useTransform(progress, [index / projects.length, 1], [1, 1 - behind * 0.045])

  return (
    <li className="issue-slot" style={{ '--i': index } as React.CSSProperties}>
      <motion.article className="issue" style={{ scale }}>
        <div className="issue-copy">
          <p className="eyebrow">{project.kind}</p>
          <h3 className="issue-title">{project.name}</h3>
          <p className="issue-blurb">{project.blurb}</p>
          <ul className="issue-points">
            {project.points.map((point) => (
              <li key={point}>
                <Spider />
                {point}
              </li>
            ))}
          </ul>
          <ul className="issue-stack" aria-label="Built with">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="issue-links">
            {project.live && (
              <Button href={project.live} icon="out" external>
                Open live site
              </Button>
            )}
            <Button href={project.repo} variant="ghost" icon="github" external>
              View code
            </Button>
          </div>
        </div>

        <Tilt className="issue-art" maxTilt={7}>
          <TiltContent className="issue-frame">
            <img src={project.image} alt={project.alt} loading="lazy" width="1600" height="808" />
          </TiltContent>
        </Tilt>
      </motion.article>
    </li>
  )
}

export function Projects() {
  const pile = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: pile, offset: ['start start', 'end end'] })

  return (
    <section className="section projects" id="projects">
      <Heading eyebrow="Featured works" text="Projects." />

      <ol className="pile" ref={pile}>
        {projects.map((project, i) => (
          <Issue key={project.name} project={project} index={i} progress={scrollYProgress} />
        ))}
      </ol>

      <p className="projects-more">
        <Button href={`${person.github}?tab=repositories`} variant="ink" icon="out" external>
          All repositories on GitHub
        </Button>
      </p>
    </section>
  )
}
