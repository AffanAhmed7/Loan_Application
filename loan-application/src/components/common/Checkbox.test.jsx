import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Checkbox from './Checkbox';

describe('Checkbox Component', () => {
  it('renders correctly with label', () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText('Accept terms')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('can be checked', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Accept terms" />);
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('renders error message and aria-invalid', () => {
    render(<Checkbox label="Accept terms" error="You must accept" />);
    expect(screen.getByRole('alert')).toHaveTextContent('You must accept');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('renders required asterisk', () => {
    render(<Checkbox label="Accept terms" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });
});
