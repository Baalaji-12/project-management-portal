import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (title.trim().length > 0 && title.trim().length < 3)
      newErrors.title = 'Title must be at least 3 characters';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (description.trim().length > 0 && description.trim().length < 10)
      newErrors.description = 'Description must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      await createTask({ title: title.trim(), description: description.trim(), status });
      navigate('/');
    } catch (err) {
      console.error('Error creating task:', err);
      setErrors({ submit: 'Failed to create task. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-task-container">
      <h2 className="page-title">➕ Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        {errors.submit && (
          <div className="form-error-banner">{errors.submit}</div>
        )}

        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            type="text"
            className={`form-input ${errors.title ? 'input-error' : ''}`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className={`form-input form-textarea ${errors.description ? 'input-error' : ''}`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            rows="5"
          />
          {errors.description && <span className="error-text">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Status</label>
          <select
            className="form-input form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <button type="submit" className="btn-submit" disabled={submitting}>
          {submitting ? 'Creating...' : '🚀 Create Task'}
        </button>
      </form>
    </div>
  );
};

export default AddTask;
