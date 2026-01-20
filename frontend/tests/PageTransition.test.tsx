import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PageTransition from '../src/components/PageTransition';

describe('PageTransition Component', () => {
  it('renders children content', () => {
    render(
      <PageTransition>
        <div>Test Content</div>
      </PageTransition>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders multiple children', () => {
    render(
      <PageTransition>
        <p>Paragraph 1</p>
        <span>Span 1</span>
        <div>Div 1</div>
      </PageTransition>
    );
    
    expect(screen.getByText('Paragraph 1')).toBeInTheDocument();
    expect(screen.getByText('Span 1')).toBeInTheDocument();
    expect(screen.getByText('Div 1')).toBeInTheDocument();
  });

  it('renders with complex content', () => {
    render(
      <PageTransition>
        <article>
          <h1>Title</h1>
          <p>Description</p>
        </article>
      </PageTransition>
    );
    
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  it('preserves child element accessibility', () => {
    render(
      <PageTransition>
        <button>Click me</button>
      </PageTransition>
    );
    
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
  });
});
