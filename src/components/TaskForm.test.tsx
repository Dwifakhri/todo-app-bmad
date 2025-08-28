import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import TaskForm from './TaskForm';
import useTaskStore from '../store/useTaskStore';

describe('TaskForm', () => {
  it('should add a task to the store when the form is submitted', () => {
    render(<TaskForm />);

    const input = screen.getByPlaceholderText('Task title');
    const button = screen.getByText('Add Task');

    act(() => {
      fireEvent.change(input, { target: { value: 'New Task' } });
    });
    act(() => {
      fireEvent.click(button);
    });

    const { tasks } = useTaskStore.getState();
    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('New Task');
  });
});