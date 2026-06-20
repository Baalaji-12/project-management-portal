import React from 'react';

const TaskCard = ({ task, onComplete, onDelete }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge-completed';
      case 'In Progress':
        return 'badge-progress';
      default:
        return 'badge-pending';
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className={`task-card ${task.status === 'Completed' ? 'task-completed' : ''}`}>
      <div className="task-card-header">
        <h5 className="task-title">{task.title}</h5>
        <span className={`status-badge ${getStatusBadge(task.status)}`}>
          {task.status}
        </span>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-meta">
        <span className="task-date">📅 {formatDate(task.created_at)}</span>
      </div>
      <div className="task-actions">
        {task.status !== 'Completed' && (
          <button
            className="btn-complete"
            onClick={() => onComplete(task._id)}
          >
            ✅ Complete
          </button>
        )}
        <button
          className="btn-delete"
          onClick={() => onDelete(task._id)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
