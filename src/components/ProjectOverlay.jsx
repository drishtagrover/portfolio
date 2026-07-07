import { useEffect } from 'react'
import styles from './ProjectOverlay.module.css'

export default function ProjectOverlay({ project, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className={styles.overlay}>
      <div className={styles.overlayNav}>
        <div className={styles.navLeft}>
          <button className={styles.back} onClick={onClose}>← Back</button>
          <span className={styles.projLabel}>Project {project.num}</span>
        </div>
        <div className={styles.links}>
          <a href={project.githubUrl || 'https://github.com/drishtagrover'} target="_blank" rel="noreferrer" className={styles.link}>↗ GitHub</a>
        </div>
      </div>

      <div className={styles.hero}>
        <div className={styles.heroEyebrow}>{project.eyebrow}</div>
        <h2 className={styles.heroTitle} dangerouslySetInnerHTML={{ __html: project.title.replace(' — ', ' —<br/>').replace(' & ', ' &<br/>') }} />
        <p className={styles.heroTagline}>{project.tagline}</p>
        <div className={styles.stack}>
          {project.stack.map((s) => (
            <span className={styles.stackTag} key={s}>{s}</span>
          ))}
        </div>
        {project.hook && (
          <div className={styles.hook}>{project.hook}</div>
        )}
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <div className={styles.screenshots}>
          <div className={styles.screenshotGrid}>
            {project.screenshots.map((s, i) => (
              <div className={styles.screenshotCard} key={i}>
                <img src={s.src} alt={s.desc} className={styles.screenshotImg} loading="lazy" />
                <div className={styles.screenshotDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.divider} />

      <div className={styles.body}>
        <div className={styles.main}>
          <div className={styles.problemBlock}>
            <div className={styles.blockIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <div className={styles.blockLabel}>The Problem</div>
            <h3 className={styles.blockTitle}>{project.problem.title}</h3>
            <p className={styles.blockBody}>{project.problem.body}</p>
          </div>

          <div className={styles.solutionBlock}>
            <div className={styles.blockIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
            <div className={styles.blockLabel}>{project.solution.title}</div>
            <ul className={styles.solutionList}>
              {project.solution.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>

          {project.learning && (
            <div className={styles.learningBlock}>
              <div className={styles.sectionLabel}>What I learned</div>
              <p className={styles.text}>{project.learning}</p>
            </div>
          )}
        </div>

        <div className={styles.highlights}>
          {project.highlights.map((h, i) => (
            <div className={styles.highlightCard} key={i}>
              <div className={styles.hIcon}>{h.icon}</div>
              <div className={styles.hLabel}>{h.label}</div>
              <div className={styles.hVal}>{h.val}</div>
              <div className={styles.hDesc}>{h.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
