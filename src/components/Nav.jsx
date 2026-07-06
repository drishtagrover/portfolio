import styles from './Nav.module.css'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <a className={styles.logo} href="#">
        <span>D</span>rishta
      </a>
      <ul className={styles.links}>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact" className={styles.cta}>Let's talk</a></li>
      </ul>
    </nav>
  )
}
