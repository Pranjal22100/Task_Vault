import React from 'react';
import './TaskCard.css';

const getStatusBadge = (status) => {
  const statusMap = {
    PENDING: { text: 'Pending', class: 'status-pending' },
    IN_PROGRESS: { text: 'In Progress', class: 'status-in-progress' },
    COMPLETED: { text: 'Completed', class: 'status-completed' },
    CANCELLED: { text: 'Cancelled', class: 'status-cancelled' }
  };
  return statusMap[status] || statusMap.PENDING;
};

const getPriorityBadge = (priority) => {
  const priorityMap = {
    LOW: { text: 'Low', class: 'priority-low' },
    MEDIUM: { text: 'Medium', class: 'priority-medium' },
    HIGH: { text: 'High', class: 'priority-high' },
    URGENT: { text: 'Urgent', class: 'priority-urgent' }
  };
  return priorityMap[priority] || priorityMap.MEDIUM;
};

const formatDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const statusBadge = getStatusBadge(task.status);
  const priorityBadge = getPriorityBadge(task.priority);

  return (
    <div className="task-card">
      <div className="task-header">
        <div className="task-badges">
          <span className={`badge status-badge ${statusBadge.class}`}>
            {statusBadge.text}
          </span>
          <span className={`badge priority-badge ${priorityBadge.class}`}>
            {priorityBadge.text}
          </span>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.dueDate && (
        <div className="task-due-date">
          📅 Due: {formatDate(task.dueDate)}
        </div>
      )}

      <div className="task-footer">
        <div className="task-date">
          Created: {formatDate(task.createdAt)}
        </div>
        <div className="task-actions">
          <button className="task-btn task-btn-edit" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="task-btn task-btn-delete" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
