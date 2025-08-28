import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useTaskStore from './useTaskStore';

describe('useTaskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
  });

  it('should add a task', () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask({ title: 'Test Task', description: 'Test Description' });
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].title).toBe('Test Task');
  });

  it('should update a task', () => {
    const { result } = renderHook(() => useTaskStore());
    const task = { title: 'Test Task', description: 'Test Description' };

    act(() => {
      result.current.addTask(task);
    });

    const taskId = result.current.tasks[0].id;
    const updatedTask = { title: 'Updated Task' };

    act(() => {
      result.current.updateTask(taskId, updatedTask);
    });

    expect(result.current.tasks[0].title).toBe('Updated Task');
  });

  it('should change the status of a task', () => {
    const { result } = renderHook(() => useTaskStore());
    const task = { title: 'Test Task', description: 'Test Description' };

    act(() => {
      result.current.addTask(task);
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.changeTaskStatus(taskId, 'Completed');
    });

    expect(result.current.tasks[0].status).toBe('Completed');
  });

  it('should delete a task', () => {
    const { result } = renderHook(() => useTaskStore());
    const task = { title: 'Test Task', description: 'Test Description' };

    act(() => {
      result.current.addTask(task);
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(taskId);
    });

    expect(result.current.tasks).toHaveLength(0);
  });
});