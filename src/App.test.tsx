import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import App from './App';
import useTaskStore from './store/useTaskStore';
import { vi } from 'vitest';

describe('App', () => {
  beforeEach(() => {
    // Reset the store before each test
    useTaskStore.setState({ tasks: [] });
  });

  it('should add a new task', () => {
    render(<App />);
    const titleInput = screen.getByPlaceholderText('Task title');
    const addTaskButton = screen.getByText('Add Task');

    act(() => {
      fireEvent.change(titleInput, { target: { value: 'New Task' } });
      fireEvent.click(addTaskButton);
    });

    expect(screen.getByText('New Task')).toBeInTheDocument();
    expect(screen.getByText('Status: Pending')).toBeInTheDocument();
  });

  it('should update a task', () => {
    useTaskStore.setState({
      tasks: [{ id: '1', title: 'Existing Task', description: '', status: 'Pending' }],
    });
    render(<App />);

    const editButton = screen.getByText('Edit');
    act(() => {
      fireEvent.click(editButton);
    });

    const titleInput = screen.getByDisplayValue('Existing Task');
    const updateButton = screen.getByText('Update Task');

    act(() => {
      fireEvent.change(titleInput, { target: { value: 'Updated Task' } });
      fireEvent.click(updateButton);
    });

    expect(screen.getByText('Updated Task')).toBeInTheDocument();
  });

  it('should change task status', () => {
    useTaskStore.setState({
      tasks: [{ id: '1', title: 'Task to Change', description: '', status: 'Pending' }],
    });
    render(<App />);

    const changeStatusButton = screen.getByText('Change Status');
    act(() => {
      fireEvent.click(changeStatusButton);
    });

    expect(screen.getByText('Status: Completed')).toBeInTheDocument();

    act(() => {
      fireEvent.click(changeStatusButton);
    });

    expect(screen.getByText('Status: Archived')).toBeInTheDocument();

    act(() => {
      fireEvent.click(changeStatusButton);
    });

    expect(screen.getByText('Status: Pending')).toBeInTheDocument();
  });

  it('should delete a task', () => {
    useTaskStore.setState({
      tasks: [{ id: '1', title: 'Task to Delete', description: '', status: 'Pending' }],
    });
    render(<App />);

    // Mock window.confirm
    window.confirm = vi.fn(() => true);

    const deleteButton = screen.getByText('Delete');
    act(() => {
      fireEvent.click(deleteButton);
    });

    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');
    expect(screen.queryByText('Task to Delete')).not.toBeInTheDocument();
    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });
});