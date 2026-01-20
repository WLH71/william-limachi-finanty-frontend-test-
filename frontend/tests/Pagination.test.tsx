import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Pagination from '../src/components/Pagination';

describe('Pagination Component', () => {
  it('renders navigation buttons', () => {
    const mockOnPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
      />
    );
    
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
  });

  it('disables previous button on first page', () => {
    const mockOnPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
      />
    );
    
    const [prevButton] = screen.getAllByRole('button');
    expect(prevButton).toBeDisabled();
  });

  it('enables next button when not on last page', () => {
    const mockOnPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
      />
    );
    
    const [, nextButton] = screen.getAllByRole('button');
    expect(nextButton).toBeEnabled();
  });

  it('calls onPageChange when next button clicked', async () => {
    const mockOnPageChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Pagination
        currentPage={1}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
      />
    );
    
    const [, nextButton] = screen.getAllByRole('button');
    await user.click(nextButton);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('disables all buttons when loading', () => {
    const mockOnPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
        isLoading={true}
      />
    );
    
    screen.getAllByRole('button').forEach(button => {
      expect(button).toBeDisabled();
    });
  });

  it('disables next button on last page', () => {
    const mockOnPageChange = vi.fn();
    render(
      <Pagination
        currentPage={9}
        totalItems={100}
        itemsPerPage={12}
        onPageChange={mockOnPageChange}
      />
    );
    
    const [, nextButton] = screen.getAllByRole('button');
    expect(nextButton).toBeDisabled();
  });
});
