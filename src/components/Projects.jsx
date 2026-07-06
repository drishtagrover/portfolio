import { useState, useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import ProjectOverlay from './ProjectOverlay'
import styles from './Projects.module.css'

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function Projects() {
  const [active, setActive] = useState(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    cardRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.header}>
        <div>
          <div className={styles.eyebrow}>Selected work</div>
          <h2 className={styles.title}>Things I've built.</h2>
        </div>
        <a href="https://github.com/drishtagrover" target="_blank" rel="noreferrer" className={styles.btnGhost}>
          All on GitHub →
        </a>
      </div>

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <div
            className={`${styles.card} fade-in`}
            key={project.id}
            ref={(el) => (cardRefs.current[i] = el)}
            onClick={() => setActive(project)}
          >
            <div className={styles.cardInner}>
              <div className={styles.num}>{project.num}</div>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span className={styles.tag} key={tag}>{tag}</span>
                ))}
              </div>
              <div className={styles.cardTitle}>{project.title}</div>
              <p className={styles.desc}>{project.desc}</p>
              <div className={styles.cta}>
                <span>Dive in <ArrowIcon /></span>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className={styles.ghLink} onClick={(e) => e.stopPropagation()}>
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <ProjectOverlay project={active} onClose={() => setActive(null)} />
      )}
    </section>
  )
}
