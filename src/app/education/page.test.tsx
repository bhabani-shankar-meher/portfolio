import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EducationPage from './page';
import { personal } from '@/data/portfolio';

describe('EducationPage', () => {
  it('renders without crashing and shows the availability copy', () => {
    render(<EducationPage />);
    expect(screen.getByText(personal.availability)).toBeInTheDocument();
  });
});
