import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SkillsPage from './page';
import { coreStack } from '@/data/portfolio';

describe('SkillsPage', () => {
  it('renders without crashing and exposes progress bars with correct ARIA values', () => {
    render(<SkillsPage />);
    const bar = screen.getByRole('progressbar', { name: coreStack[0].name });
    expect(bar).toHaveAttribute('aria-valuenow', String(coreStack[0].level));
  });
});
