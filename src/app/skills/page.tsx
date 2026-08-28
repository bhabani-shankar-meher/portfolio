import type { Metadata } from 'next';
import {
  coreStack,
  aiTools,
  leadershipItems,
  deliveryMetrics,
  engineeringImpact,
  personal,
} from '@/data/portfolio';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Skills & Projects',
  description:
    'A granular breakdown of architectural capabilities, delivery frameworks, and full-stack implementation strategies.',
};

export default function SkillsPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────── */}
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} aria-hidden="true">
          <div className={styles.orb} />
        </div>
        <div className="container">
          <div className="section-label">
            <span className="label-tag">Technical Ecosystem</span>
          </div>
          <h1 className={styles.pageTitle}>The Technical Arsenal</h1>
          <p className={styles.pageSubtitle}>
            A granular breakdown of architectural capabilities, delivery frameworks,
            and full-stack implementation strategies. Built on a foundation of
            precision and performance.
          </p>
        </div>
      </section>

      {/* ── Core Stack + AI Tools ─────────────────────────────────── */}
      <section className="section surface-shift">
        <div className="container">
          <div className={styles.twoCol}>
            {/* Core Stack */}
            <div className={styles.stackPanel}>
              <div className="section-label">
                <span className="label-primary">Core Stack</span>
              </div>
              <h2 className={styles.panelTitle}>Foundational Technologies</h2>
              <div className={styles.stackBars}>
                {coreStack.map((item) => (
                  <div key={item.name} className={styles.stackItem}>
                    <div className={styles.stackItemHeader}>
                      <span className={styles.stackName}>{item.name}</span>
                      <span className={styles.stackLevel}>{item.level}%</span>
                    </div>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow={item.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={item.name}
                    >
                      <div
                        className="progress-fill"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Tools */}
            <div className={styles.aiPanel}>
              <div className="section-label">
                <span className="label-tertiary">AI Tooling</span>
              </div>
              <h2 className={styles.panelTitle}>AI-Augmented Development</h2>
              <p className={styles.panelDesc}>
                Leveraging cutting-edge AI tooling to accelerate delivery, improve
                code quality, and explore intelligent system design patterns.
              </p>
              <div className={styles.aiTags}>
                {aiTools.map((tool) => (
                  <span key={tool} className="chip chip-tertiary">{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership + Delivery Metrics ─────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            {/* Leadership */}
            <div>
              <div className="section-label">
                <span className="label-primary">Leadership</span>
              </div>
              <h2 className={styles.panelTitle}>Engineering Leadership</h2>
              <ul className={styles.leadershipList}>
                {leadershipItems.map((item) => (
                  <li key={item} className={styles.leadershipItem}>
                    <span className={styles.checkIcon}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery Metrics */}
            <div>
              <div className="section-label">
                <span className="label-primary">Delivery</span>
              </div>
              <h2 className={styles.panelTitle}>By the Numbers</h2>
              <div className={styles.metricsGrid}>
                {deliveryMetrics.map((m) => (
                  <div key={m.label} className={`card ${styles.metricCard}`}>
                    <span className={styles.bigNumber}>{m.value}</span>
                    <span className={styles.metricCardLabel}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Engineering Impact (Projects) ─────────────────────────── */}
      <section id="projects" className="section surface-shift">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Engineering Impact</span>
            </div>
            <h2>Selected Works</h2>
            <p className={styles.sectionDesc}>
              Demonstrating scalable architecture, user-centric engineering,
              and business-driven results across global enterprise platforms.
            </p>
          </div>
          <div className={styles.impactGrid}>
            {engineeringImpact.map((project) => (
              <div key={project.title} className={`card card-accent ${styles.impactCard}`}>
                <div className={styles.impactHeader}>
                  <div>
                    <p className="label-primary label-spaced">{project.company}</p>
                    <h3 className={styles.impactTitle}>{project.title}</h3>
                  </div>
                  <div className={styles.impactBadge}>
                    <span className="chip chip-tertiary">{project.impact}</span>
                  </div>
                </div>
                <p className={styles.impactDesc}>{project.description}</p>
                <div className={styles.impactTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className={styles.ctaStrip}>
            <div>
              <h3 className={styles.ctaTitle}>Ready to Build Something Remarkable?</h3>
              <p className={styles.ctaDesc}>
                Let&apos;s discuss your next high-performance project.
              </p>
            </div>
            <a href={`mailto:${personal.email}`} className="btn-primary">
              Start a Conversation →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
