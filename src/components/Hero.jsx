import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

const primaryStack = ['Python', 'Java', 'Django', 'React.js', 'TypeScript', 'PostgreSQL']
const secondaryStack = ['Node.js', 'MongoDB', 'Flask', 'REST API', 'PyTorch', 'Git', 'Tailwind CSS']

const stats = [
  { value: 350, suffix: '+', label: 'DSA problems solved' },
  { value: 200, suffix: '+', label: 'Days on LeetCode' },
  { value: 2, suffix: '', label: 'Products shipped' },
  { value: 500, suffix: '+', label: 'Leads automated / week' },
]

function CountUp({ value, suffix }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const step = value / 60
    const timer = setInterval(() => {
      current += step
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [value])

  return <>{count}{suffix}</>
}

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <div className={styles.eyebrow}>2026 Batch: B.Tech CSE</div>

        <h1 className={styles.name}>
          Drishta<br />
          <span className={styles.accent}>Grover.</span>
        </h1>

        <p className={styles.desc}>
          I am a full stack developer building scalable web applications with modern technologies
          and solve real-world problems with clean, efficient code.
        </p>

        <div className={styles.statsRow}>
          {stats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <div className={styles.statNum}>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <a href="#projects" className={styles.btnPrimary}>See my work</a>
          <a href="mailto:drishtagrover13781@gmail.com" className={styles.btnGhost}>Get in touch →</a>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.infoBlock}>
          <div className={styles.infoLabel}>Education</div>
          <div className={styles.infoRow}>
            <div>
              <div className={styles.infoTitle}>B.Tech Computer Science Engineering</div>
              <div className={styles.infoSub}>GGSIPU, Delhi</div>
            </div>
            <div className={styles.infoDate}>2022 – 2026</div>
          </div>
        </div>

        <div className={styles.infoBlock}>
          <div className={styles.infoLabel}>Tech Stack</div>

          <div className={styles.stackRow}>
            <span className={styles.stackDot} data-tier="primary" />
            <div className={styles.stackTags}>
              {primaryStack.map(t => (
                <span key={t} className={styles.tagPrimary}>{t}</span>
              ))}
            </div>
          </div>

          <div className={styles.stackRow}>
            <span className={styles.stackDot} data-tier="secondary" />
            <div className={styles.stackTags}>
              {secondaryStack.map(t => (
                <span key={t} className={styles.tagSecondary}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.infoBlock}>
          <div className={styles.infoLabel}>Currently</div>
          <div className={styles.infoTitle}>Software Developer Intern @ Vite Knowledge</div>
          <div className={styles.infoSub}>Building features end to end · Live in production</div>
        </div>
      </div>
    </section>
  )
}
