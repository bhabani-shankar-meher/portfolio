'use client';
import { useState, FormEvent } from 'react';

type Styles = Record<string, string>;

export default function ContactForm({ styles }: { styles: Styles }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return <p style={{ color: 'var(--tertiary)', padding: '24px 0' }}>Message sent! I&apos;ll get back to you soon.</p>;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="visually-hidden"
      />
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
      {status === 'error' && (
        <p role="alert" style={{ color: 'var(--error)', marginBottom: '12px' }}>Something went wrong. Please try again.</p>
      )}
      <button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
        {status !== 'sending' && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
          </svg>
        )}
      </button>
    </form>
  );
}
