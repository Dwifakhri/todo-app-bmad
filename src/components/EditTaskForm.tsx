import React, { useState } from 'react';
import useTaskStore from '../store/useTaskStore';
import { Task } from '../types';

type EditTaskFormProps = {
  task: Task;
  onClose: () => void;
};

const EditTaskForm: React.FC<EditTaskFormProps> = ({ task, onClose }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const updateTask = useTaskStore((state) => state.updateTask);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTask(task.id, { title, description });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Update Task</button>
        </form>
      </div>
    </div>
  );
};

export default EditTaskForm;