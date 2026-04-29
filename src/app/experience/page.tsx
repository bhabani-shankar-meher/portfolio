import type { Metadata } from 'next';
import Link from 'next/link';
import { experiences, technicalMastery, personal } from '@/data/portfolio';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Professional Experience',
  description:
    'A chronological breakdown of technical leadership and architectural precision across global enterprise systems.',
};

export default function ExperiencePage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────── */}
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} aria-hidden="true">
          <div className={styles.orb} />
        </div>
        <div className="container">
          <div className="section-label">
            <span className="label-tag">Career</span>
          </div>
          <h1 className={styles.pageTitle}>Engineering High-Performance Solutions</h1>
          <p className={styles.pageSubtitle}>
            A chronological breakdown of technical leadership and architectural
            precision across global enterprise systems.
          </p>
        </div>
      </section>

      {/* ── Experience Timeline ───────────────────────────────────── */}
      <section className="section surface-shift">
        <div className="container">
          <div className={styles.timeline}>
            {experiences.map((exp, i) => (
              <div key={exp.company} className={styles.timelineItem}>
                {/* Connector */}
                <div className={styles.connector}>
                  <div className={styles.connectorDot}>
                    <span className={styles.connectorLogo}>{exp.logo}</span>
                  </div>
                  {i < experiences.length - 1 && <div className={styles.connectorLine} />}
                </div>

                {/* Content */}
                <div className={styles.experienceCard}>
                  <div className={styles.expHeader}>
                    <div className={styles.expInfo}>
                      <p className="label-primary" style={{ marginBottom: 6 }}>{exp.duration}</p>
                      <h2 className={styles.expCompany}>{exp.company}</h2>
                      <h3 className={styles.expRole}>{exp.role}</h3>
                    </div>
                    <div className={styles.expMetrics}>
                      {exp.metrics.map((m) => (
                        <div key={m.label} className={styles.metricBox}>
                          <span className={styles.metricVal}>{m.value}</span>
                          <span className={styles.metricLbl}>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className={styles.highlights}>
                    {exp.highlights.map((h) => (
                      <li key={h} className={styles.highlight}>
                        <span className={styles.highlightBullet} />
                        <p>{h}</p>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.expTags}>
                    {exp.tags.map((tag) => (
                      <span key={tag} className="chip">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technical Mastery ─────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Expertise</span>
            </div>
            <h2>Technical Mastery</h2>
            <p className={styles.sectionDesc}>
              Core areas of deep specialization built over 5+ years of enterprise engineering.
            </p>
          </div>
          <div className={styles.masteryGrid}>
            {technicalMastery.map((item) => (
              <div key={item.area} className={`card card-accent ${styles.masteryCard}`}>
                <div className={styles.masteryIcon}>{item.icon}</div>
                <h3 className={styles.masteryArea}>{item.area}</h3>
                <p className={styles.masteryDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA strip ─────────────────────────────────────────────── */}
      <section className="section-sm surface-shift">
        <div className="container">
          <div className={styles.ctaStrip}>
            <div>
              <h3 className={styles.ctaTitle}>Interested in working together?</h3>
              <p className={styles.ctaDesc}>Let&apos;s discuss your architecture challenges.</p>
            </div>
            <div className={styles.ctaBtns}>
              <a href={`mailto:${personal.email}`} className="btn-primary">Get in Touch</a>
              <Link href="/skills" className="btn-secondary">View Skills →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
