'use client';
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px', textAlign: 'center' }}>
      <h2 style={{ color: 'var(--on-surface)' }}>Something went wrong</h2>
      <p style={{ color: 'var(--on-surface-variant)' }}>{error.message || 'An unexpected error occurred.'}</p>
      <button className="btn-primary" onClick={reset}>Try again</button>
    </div>
  );
}
