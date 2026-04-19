import type { Metadata } from 'next';
import { education, certifications, personal } from '@/data/portfolio';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Education & Contact',
  description:
    'Academic background, certifications, and contact information for Bhabani Shankar Meher.',
};

export default function EducationPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────── */}
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} aria-hidden="true">
          <div className={styles.orb} />
        </div>
        <div className="container">
          <div className="section-label">
            <span className="label-tag">Academic & Outreach</span>
          </div>
          <h1 className={styles.pageTitle}>Academic & Outreach</h1>
          <p className={styles.pageSubtitle}>
            A journey of continuous learning—from formal postgraduate degrees at
            premier institutions to specialized cloud and engineering certifications.
          </p>
        </div>
      </section>

      {/* ── Formal Education ──────────────────────────────────────── */}
      <section className="section surface-shift">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Formal Education</span>
            </div>
            <h2>Academic Foundation</h2>
          </div>
          <div className={styles.educationGrid}>
            {education.map((edu, i) => (
              <div key={i} className={`card card-accent ${styles.eduCard}`}>
                <div className={styles.eduLogoWrap}>
                  <div className={styles.eduLogo}>{edu.logo}</div>
                </div>
                <div className={styles.eduContent}>
                  <p className="label-primary" style={{ marginBottom: 8 }}>{edu.year}</p>
                  <h3 className={styles.eduDegree}>{edu.degree}</h3>
                  <p className={styles.eduInstitution}>{edu.institution}</p>
                  <p className={styles.eduDesc}>{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">
              <span className="label-tag">Certifications</span>
            </div>
            <h2>Professional Certifications</h2>
          </div>
          <div className={styles.certGrid}>
            {certifications.map((cert, i) => (
              <div key={i} className={`card ${styles.certCard}`}>
                <div className={styles.certBadge}>
                  <span className="chip chip-primary">{cert.badge}</span>
                </div>
                <div className={styles.certContent}>
                  <p className="label-primary" style={{ marginBottom: 6 }}>{cert.year}</p>
                  <h3 className={styles.certName}>{cert.name}</h3>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                </div>
                <div className={styles.certVerify}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  <span>Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Section ───────────────────────────────────────── */}
      <section id="contact" className="section surface-shift">
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Left: Info */}
            <div className={styles.contactInfo}>
              <div className="section-label">
                <span className="label-tag">Contact</span>
              </div>
              <h2 className={styles.contactTitle}>Let&apos;s Build Together</h2>
              <p className={styles.contactDesc}>
                Interested in a collaboration, have a project in mind, or just want
                to discuss high-performance architecture? Drop a message.
              </p>

              <div className={styles.contactDetails}>
                <div className={styles.contactDetail}>
                  <div className={styles.detailIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="label-tag" style={{ marginBottom: 4 }}>Email</p>
                    <a href={`mailto:${personal.email}`} className={styles.detailValue}>{personal.email}</a>
                  </div>
                </div>

                <div className={styles.contactDetail}>
                  <div className={styles.detailIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="label-tag" style={{ marginBottom: 4 }}>Location</p>
                    <span className={styles.detailValueMuted}>{personal.location}</span>
                  </div>
                </div>

                <div className={styles.contactDetail}>
                  <div className={styles.detailIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3cddc7" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <p className="label-tag" style={{ marginBottom: 4 }}>Availability</p>
                    <span className={styles.available}>Open to Select Opportunities</span>
                  </div>
                </div>
              </div>

              <div className={styles.socialLinks}>
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  <span>GitHub</span>
                </a>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div className={styles.contactForm}>
              <h3 className={styles.formTitle}>Send a Message</h3>
              <form className={styles.form} action={`mailto:${personal.email}`} method="POST">
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className="label-tag">Name</label>
                    <input id="name" type="text" name="name" placeholder="Your name" className={styles.input} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className="label-tag">Email</label>
                    <input id="email" type="email" name="email" placeholder="you@company.com" className={styles.input} required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="subject" className="label-tag">Subject</label>
                  <input id="subject" type="text" name="subject" placeholder="What are you building?" className={styles.input} required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="message" className="label-tag">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell me about your project, its challenges, and how I can help..."
                    className={styles.textarea}
                    required
                  />
                </div>
                <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
