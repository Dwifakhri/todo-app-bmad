import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import EditTaskForm from './EditTaskForm';
import useTaskStore from '../store/useTaskStore';
import { Task } from '../types';
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock the store's updateTask function
const updateTaskMock = vi.fn();
useTaskStore.setState({ updateTask: updateTaskMock });

describe('EditTaskForm', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Original Title',
    description: 'Original Description',
    status: 'Pending',
  };
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should pre-fill the form with task data', () => {
    render(<EditTaskForm task={mockTask} onClose={mockOnClose} />);

    expect(screen.getByDisplayValue('Original Title')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Original Description')).toBeInTheDocument();
  });

  it('should call updateTask and onClose on form submission', () => {
    render(<EditTaskForm task={mockTask} onClose={mockOnClose} />);

    const titleInput = screen.getByDisplayValue('Original Title');
    const descriptionInput = screen.getByDisplayValue('Original Description');
    const updateButton = screen.getByText('Update Task');

    act(() => {
      fireEvent.change(titleInput, { target: { value: 'New Title' } });
      fireEvent.change(descriptionInput, { target: { value: 'New Description' } });
    });
    act(() => {
      fireEvent.click(updateButton);
    });

    expect(updateTaskMock).toHaveBeenCalledWith(
      mockTask.id,
      { title: 'New Title', description: 'New Description' }
    );
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when close button is clicked', () => {
    render(<EditTaskForm task={mockTask} onClose={mockOnClose} />);

    const closeButton = screen.getByText('×'); // The 'x' character for close
    act(() => {
      fireEvent.click(closeButton);
    });

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});