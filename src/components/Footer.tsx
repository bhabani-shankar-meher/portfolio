import Link from 'next/link';
import { personal, navLinks } from '@/data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoMark}>{personal.initials}</span>
              <span className={styles.logoText}>{personal.name}</span>
            </Link>
            <p className={styles.bio}>
              Senior Full-Stack Engineer dedicated to the craft of precision.
              Building high-performance systems where architectural integrity meets
              seamless user experience.
            </p>
            <div className={styles.socials}>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                LinkedIn
              </a>
              <a href={`mailto:${personal.email}`} className={styles.socialLink}>
                Email
              </a>
            </div>
          </div>

          <div className={styles.links}>
            <p className="label-tag" style={{ marginBottom: '16px' }}>Navigation</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contact}>
            <p className="label-tag" style={{ marginBottom: '16px' }}>Get in Touch</p>
            <a href={`mailto:${personal.email}`} className={styles.email}>{personal.email}</a>
            <p className={styles.location}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              {personal.location}
            </p>
            <p className={styles.availability}>
              <span className={styles.dot} />
              Available for Select Opportunities
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {personal.name}. Built with Precision.
          </p>
          <p className={styles.tech}>
            Next.js · TypeScript · The Precise Architect
          </p>
        </div>
      </div>
    </footer>
  );
}
