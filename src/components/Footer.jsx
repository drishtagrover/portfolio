import { useEffect, useRef } from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  const ref = useRef(null)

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
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className={`${styles.footer} fade-in`} ref={ref}>
      <div className={styles.logo}><span>D</span>rishta Grover</div>
      <div className={styles.copy}>© 2026 - Drishta Grover</div>
    </footer>
  )
}
