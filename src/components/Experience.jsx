import { useEffect, useRef, useState } from 'react'
import styles from './Experience.module.css'

const experiences = [
  {
    date: 'Mar 2026 - Present',
    role: 'Software Developer Intern',
    company: 'Vite Knowledge - Delhi',
    logo: '/viteLogo.jpeg',
    stack: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Flask', 'Python'],
    points: [
      'Built a lead generation & management system (React + TypeScript, Django, PostgreSQL) onboarding 1,000+ doctors and hospital partners - automated validation pipelines processing 500+ leads per week.',
      'Designed a full-stack Placement & Alumni Portal (React, Flask, PostgreSQL) with RBAC, consent-driven onboarding for 50+ students, bulk Excel job upload (100+ postings), and mock interview scheduling across 50+ sessions.',
    ],
  },
  {
    date: 'Jun 2025 - Aug 2025',
    role: 'Full Stack Developer Intern',
    company: 'FuturioNIC - Gurgaon',
    logo: '/futurionicLogo.jpeg',
    stack: ['React', 'MongoDB', 'JWT', 'Clerk', 'REST APIs'],
    points: [
      'Built frontend & backend modules for HRCOSMO (HRMS) - streamlining recruitment, onboarding, payroll, and performance tracking across 200+ employees in a live production environment.',
      'Designed and deployed RESTful APIs (React + MongoDB) with JWT-based auth and Clerk identity management, ensuring secure role-gated access for HR and admin workflows.',
    ],
  },
  {
    date: '2024',
    role: 'Frontend Developer Intern',
    company: 'Railway Protection Force (RPF Delhi)',
    logo: '/rpf.jpg',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    points: [
      'Built accessibility-compliant UI modules for government internal dashboards used in personnel and incident management at scale.',
      'Developed responsive frontend interfaces following strict government accessibility requirements, ensuring reliable operation across internal systems.',
    ],
  },
]

export default function Experience() {
  const cardRefs = useRef([])
  const [flipped, setFlipped] = useState(() => experiences.map(() => false))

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

  const toggleFlip = (i) => {
    setFlipped((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
  }

  return (
    <section className={styles.experience} id="experience">
      <div className={styles.eyebrow}>Work experience</div>
      <h2 className={styles.title}>Where I've shipped.</h2>
      <div className={styles.grid}>
        {experiences.map((exp, i) => (
          <div
            className={`${styles.card} fade-in`}
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
            onClick={() => toggleFlip(i)}
          >
            <div className={`${styles.cardInner} ${flipped[i] ? styles.flipped : ''}`}>
              <div className={styles.cardFront}>
                {exp.logo && <img src={exp.logo} alt="" className={styles.logo} />}
                <div className={styles.date}>{exp.date}</div>
                <div className={styles.role}>{exp.role}</div>
                <div className={styles.company}>{exp.company}</div>
                <div className={styles.tags}>
                  {exp.stack.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <div className={styles.flipHint}>Tap for details ↻</div>
              </div>

              <div className={styles.cardBack}>
                <ul>
                  {exp.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}