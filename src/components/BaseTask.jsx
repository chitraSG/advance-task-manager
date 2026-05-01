import { memo } from 'react';

function BaseTask({ task, onToggle, onDelete }) {
  const due = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <article
      className={`task-card${task.done ? ' task-card--done' : ''}`}
      data-priority={task.priority}
    >
      <div className="task-card__main">
        <label className="task-card__check">
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
            aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
          />
          <span className="task-card__name">{task.name}</span>
        </label>
        {task.description ? (
          <p className="task-card__desc">{task.description}</p>
        ) : null}
        <div className="task-card__meta">
          {due ? <span className="task-card__due">Due {due}</span> : null}
          <span className="task-card__priority">{task.priority}</span>
        </div>
      </div>
      <button
        type="button"
        className="task-card__delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </article>
  );
}

export const MemoizedBaseTask = memo(BaseTask);
