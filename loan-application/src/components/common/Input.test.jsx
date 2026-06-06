import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Input from './Input';

describe('Input Component', () => {
  it('renders correctly with label and field', () => {
    render(
      <Input>
        <Input.Label htmlFor="test-input">Test Label</Input.Label>
        <Input.Field id="test-input" placeholder="Enter text" />
      </Input>
    );
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('shows required asterisk when required is true', () => {
    render(
      <Input>
        <Input.Label required>Required Label</Input.Label>
      </Input>
    );
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders help text', () => {
    render(
      <Input>
        <Input.Field />
        <Input.HelpText>Helpful info</Input.HelpText>
      </Input>
    );
    expect(screen.getByText('Helpful info')).toBeInTheDocument();
  });

  it('sets aria-invalid to true when hasError is true', () => {
    render(
      <Input>
        <Input.Field hasError={true} />
      </Input>
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });
});
