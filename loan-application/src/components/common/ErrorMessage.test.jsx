import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ErrorMessage from './ErrorMessage';

describe('ErrorMessage Component', () => {
  it('does not render when error is null or undefined', () => {
    const { container } = render(<ErrorMessage error={null} id="test-error" />);
    expect(container.firstChild).toBeNull();
  });

  it('renders a simple string error', () => {
    render(<ErrorMessage error="This is required" id="test-error" />);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('This is required');
    expect(alert).toHaveAttribute('id', 'test-error');
  });

  it('renders a react-hook-form error object', () => {
    const errorObj = { type: 'required', message: 'Field is required' };
    render(<ErrorMessage error={errorObj} id="test-error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Field is required');
  });

  it('has aria-live="polite"', () => {
    render(<ErrorMessage error="Error" id="test-error" />);
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'polite');
  });
});
