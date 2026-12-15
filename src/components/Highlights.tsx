import { motion } from 'motion/react'
import { headlines, person } from '../data'
import { Heading } from './Bits'

const [winPhoto] = Object.values(
  import.meta.glob<string>('../assets/kaizen.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
    query: '?url',
  }),
)

export function Highlights() {
  const { top, lead, side } = headlines
  return (
    <section className="section news" id="highlights">
      <Heading eyebrow="Making headlines" text="Highlights." />

      {/* the old spinning-newspaper cut: the front page whirls in and lands */}
      {/* the untransformed wrapper is what gets observed: the shrunken paper's own box sits
          at its centre, far below the fold on a phone */}
      <motion.div initial="out" whileInView="in" viewport={{ once: true, amount: 0.15 }}>
      <motion.article
        className="paper"
        variants={{
          out: { rotate: -540, scale: 0.12, opacity: 0 },
          in: { rotate: 0, scale: 1, opacity: 1 },
        }}
        transition={{ duration: 1.15, ease: [0.16, 0.84, 0.3, 1] }}
      >
        <header className="paper-mast">
          <p className="paper-name">The Daily Commit</p>
          <p className="paper-strip">
            <span>{person.location.split(',')[0]} edition</span>
            <span>All the news that compiles</span>
            <span>2026</span>
          </p>
        </header>

        <div className="story story-lead story-top">
          <p className="story-section">{top.section}</p>
          <h3>{top.title}</h3>
          {winPhoto && (
            <figure className="press-photo">
              <img src={winPhoto} alt="Team KAIZEN receiving the ₹25,000 first prize at Hack On Track" width="1280" height="722" loading="lazy" />
            </figure>
          )}
          <p><strong>{top.dateline}.</strong> {top.body}</p>
          <p>{top.journey}</p>
        </div>

        <div className="paper-body">
          <div className="story story-lead">
            <p className="story-section">{lead.section}</p>
            <h3>{lead.title}</h3>
            <div className="story-cols">
              <figure className="press-photo">
                <img src={lead.image} alt={lead.alt} loading="lazy" width="853" height="1280" />
              </figure>
              <p>
                <strong>{lead.dateline}.</strong> {lead.body}
              </p>
            </div>
          </div>

          <div className="paper-side">
            {side.map((story) => (
              <div className="story" key={story.title}>
                <p className="story-section">{story.section}</p>
                <h3>{story.title}</h3>
                {story.image && (
                  <figure className="press-photo">
                    <img src={story.image} alt={story.alt} loading="lazy" width="1280" height="960" />
                  </figure>
                )}
                <p>{story.body}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.article>
      </motion.div>
    </section>
  )
}
