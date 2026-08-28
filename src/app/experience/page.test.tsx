import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ExperiencePage from './page';
import { experiences } from '@/data/portfolio';

describe('ExperiencePage', () => {
  it('renders without crashing and lists the first experience', () => {
    render(<ExperiencePage />);
    expect(screen.getByText(experiences[0].company)).toBeInTheDocument();
  });
});
