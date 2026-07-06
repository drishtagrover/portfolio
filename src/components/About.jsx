import { useEffect, useRef } from 'react'
import styles from './About.module.css'

const skillGroups = [
  {
    label: 'Languages',
    tags: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Frameworks',
    tags: ['React.js', 'Django', 'Flask', 'Node.js', 'Express.js','Tailwind CSS'],
  },
  {
    label: 'ML / Data',
    tags: ['PyTorch', 'HuggingFace', 'Scikit-learn', 'Pandas', 'NumPy', 'BERT', 'BiLSTM'],
  },
  {
    label: 'Databases & Tools',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Git', 'Postman', 'IntelliJ'],
  },
]

export default function About() {
  const leftRef = useRef(null)
  const groupRefs = useRef([])

  useEffect(() => {
    const targets = [leftRef.current, ...groupRefs.current].filter(Boolean)
    if (targets.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={`${styles.left} fade-in`} ref={leftRef}>
          <div className={styles.eyebrow}>About me</div>
          <h2 className={styles.title}>Builder.<br />Learner.<br />Human.</h2>
          <div className={styles.body}>
            <p>Final-year CS student who builds things that run in production. I've shipped at 2 internships before graduating - healthtech and HRMS, real users, real scale. Backend is where I'm going deep right now: APIs, databases, system internals, how things actually hold up. I compete in contests, write Python and Java, and occasionally own the full stack when the project needs it. I want to work somewhere the backend isn't an afterthought.</p>
          </div>
        </div>
        <div className={styles.right}>
          {skillGroups.map((group, i) => (
            <div
              className={`${styles.skillGroup} fade-in`}
              key={group.label}
              ref={(el) => (groupRefs.current[i] = el)}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.skillGroupLabel}>{group.label}</div>
              <div className={styles.skillTags}>
                {group.tags.map((tag) => (
                  <span className={styles.skillTag} key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
