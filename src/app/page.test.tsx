import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';
import { personal } from '@/data/portfolio';

describe('HomePage', () => {
  it('renders without crashing and shows the tagline', () => {
    render(<HomePage />);
    expect(screen.getByText(personal.tagline)).toBeInTheDocument();
  });
});
