import { useEffect, useRef } from 'react'
import styles from './Contact.module.css'

const contactLinks = [
  {
    href: 'mailto:drishtagrover13781@gmail.com',
    icon: '✉',
    label: 'Email',
    val: 'drishtagrover13781@gmail.com',
  },
  {
    href: 'https://linkedin.com/in/drishta-grover-1ba1882b2',
    icon: 'in',
    label: 'LinkedIn',
    val: 'drishta-grover-1ba1882b2',
    external: true,
  },
  {
    href: 'https://github.com/drishtagrover',
    icon: '⌥',
    label: 'GitHub',
    val: 'github.com/drishtagrover',
    external: true,
  },
  {
    href: 'https://leetcode.com/drishtagrover',
    icon: '</>',
    label: 'LeetCode',
    val: '320+ problems',
    external: true,
  },
]

export default function Contact() {
  const leftRef = useRef(null)
  const rightRef = useRef(null)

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
      { threshold: 0.15 }
    )
    if (leftRef.current) observer.observe(leftRef.current)
    if (rightRef.current) observer.observe(rightRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.inner}>
        <div className="fade-in" ref={leftRef}>
          <div className={styles.eyebrow}>Contact</div>
          <h2 className={styles.title}>Let's build<br />something.</h2>
          <p className={styles.desc}>
            Open to full time fresher roles, internships, freelance projects, and collaborations in full-stack web and ML. If you have a problem worth solving, I'd love to hear it.
          </p>
          <div className={styles.availability}>
            <div className={styles.avLabel}>
              <span className={styles.avDot} />Available now
            </div>
            <div className={styles.avText}>Open for opportunities · July 2026</div>
          </div>
        </div>
        <div className="fade-in" ref={rightRef}>
          <div className={styles.links}>
            {contactLinks.map((link) => (
              <a
                href={link.href}
                className={styles.link}
                key={link.label}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <div className={styles.clIcon}>{link.icon}</div>
                <div>
                  <div className={styles.clLabel}>{link.label}</div>
                  <div className={styles.clVal}>{link.val}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
