// Template: replace COMPONENT_NAME
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { COMPONENT_NAME } from './COMPONENT_NAME';

describe('COMPONENT_NAME', () => {
  it('renders without crashing', () => {
    render(<COMPONENT_NAME>Test</COMPONENT_NAME>);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  // Add behavioural tests below
});
