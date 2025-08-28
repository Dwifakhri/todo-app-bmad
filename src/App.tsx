import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import EditTaskForm from './components/EditTaskForm';
import useTaskStore from './store/useTaskStore';
import { Task } from './types';

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const changeTaskStatus = useTaskStore((state) => state.changeTaskStatus);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const cycleStatus = (task: Task) => {
    const statuses: Task['status'][] = ['Pending', 'Completed', 'Archived'];
    const currentIndex = statuses.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    changeTaskStatus(task.id, statuses[nextIndex]);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  return (
    <div>
      <h1>Todo App</h1>
      <TaskForm />
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <button onClick={() => setEditingTask(task)}>Edit</button>
            <button onClick={() => cycleStatus(task)}>Change Status</button>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {editingTask && (
        <EditTaskForm
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}

export default App;