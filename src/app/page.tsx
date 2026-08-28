import type { Metadata } from 'next';
import Link from 'next/link';
import {
  personal,
  philosophyItems,
  featuredProjects,
  techStackCategories,
} from '@/data/portfolio';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Bhabani Shankar Meher | The Precise Architect',
  description:
    'Senior Full-Stack Engineer building high-performance systems where architectural integrity meets seamless user experience.',
};

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.orb1} />
          <div className={styles.orb2} />
          <div className={styles.grid} />
        </div>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <div className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                <span className="label-primary">Available for Opportunities</span>
              </div>
              <h1 className={`${styles.heroTitle} display-lg`}>
                {personal.tagline}
              </h1>
              <p className={styles.heroBio}>{personal.bio}</p>
              <div className={styles.heroStats}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{personal.yearsExperience}</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statValue}>50k+</span>
                  <span className={styles.statLabel}>Events/sec Handled</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statValue}>25+</span>
                  <span className={styles.statLabel}>Engineers Mentored</span>
                </div>
              </div>
              <div className={styles.heroCta}>
                <Link href="/experience" className="btn-primary">
                  View My Work
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
                <a href={`mailto:${personal.email}`} className="btn-secondary">
                  Get in Touch
                </a>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.codeCard}>
                <div className={styles.codeCardHeader}>
                  <span className={styles.dot} style={{ background: '#ff5f57' }} />
                  <span className={styles.dot} style={{ background: '#febc2e' }} />
                  <span className={styles.dot} style={{ background: '#28c840' }} />
                  <span className={styles.codeCardTitle}>architecture.ts</span>
                </div>
                <pre className={styles.code}>{`interface System {
  scalability: "horizontal";
  latency:     "<1ms";
  uptime:      "99.99%";
  security:    "zero-trust";
}

const architect = {
  name: "Bhabani Shankar",
  stack: ["React", "Next.js", "Node.js",
          "AWS", "TypeScript", "MongoDB"],
  philosophy: "precision first",
};`}</pre>
              </div>
              <div className={styles.floatingChips}>
                {['Next.js', 'React', 'JavaScript', 'AWS', 'Node.js', 'GraphQL', "TypeScript", "REST API", "MongoDB"].map((t) => (
                  <span key={t} className="chip chip-primary">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ───────────────────────────────────────────────── */}
      <section className={`section surface-shift`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Philosophy</span>
            </div>
            <h2>Engineered Precision.</h2>
            <p className={styles.sectionDesc}>
              My philosophy treats every line of code as a structural component in
              a larger machine. Reliability isn&apos;t a feature—it&apos;s the foundation.
            </p>
          </div>
          <div className={styles.philosophyGrid}>
            {philosophyItems.map((item) => (
              <div key={item.title} className={`card card-accent ${styles.philosophyCard}`}>
                <div className={styles.philosophyIcon}>{item.icon}</div>
                <h3 className={styles.philosophyTitle}>{item.title}</h3>
                <p className={styles.philosophyDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionRow}>
            <div>
              <div className="section-label">
                <span className="label-tag">Case Studies</span>
              </div>
              <h2>Featured Projects.</h2>
            </div>
            <Link href="/skills#projects" className="btn-ghost">
              View All Projects →
            </Link>
          </div>
          <div className={styles.projectsGrid}>
            {featuredProjects.map((project, i) => (
              <div key={project.id} className={`${styles.projectCard} ${i === 0 ? styles.projectCardFeatured : ''}`}>
                <div className={styles.projectCardInner}>
                  <div className={styles.projectMeta}>
                    <span className="label-primary">{project.category}</span>
                  </div>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectMetrics}>
                    {project.metrics.map((m) => (
                      <div key={m.label} className={styles.metric}>
                        <span className={styles.metricValue}>{m.value}</span>
                        <span className={styles.metricLabel}>{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.projectGlow} style={{ '--glow-color': project.color } as React.CSSProperties} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Arsenal ─────────────────────────────────────────────── */}
      <section className="section surface-shift">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Arsenal</span>
            </div>
            <h2>The Technical Arsenal.</h2>
            <p className={styles.sectionDesc}>
              Selected technologies curated for high-performance enterprise applications.
            </p>
          </div>
          <div className={styles.arsenalGrid}>
            {techStackCategories.map((cat) => (
              <div key={cat.category} className={`card ${styles.arsenalCard}`}>
                <p className="label-primary" style={{ marginBottom: '16px' }}>{cat.category}</p>
                <div className={styles.arsenalTags}>
                  {cat.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaGlow} />
            <div className="section-label" style={{ justifyContent: 'center' }}>
              <span className="label-tertiary">Collaboration</span>
            </div>
            <h2 className={styles.ctaTitle}>Ready to build something remarkable?</h2>
            <p className={styles.ctaDesc}>
              Currently accepting select contract opportunities and consulting for
              architectural reviews.
            </p>
            <div className={styles.ctaButtons}>
              <a href={`mailto:${personal.email}`} className="btn-primary">
                Start a Conversation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
