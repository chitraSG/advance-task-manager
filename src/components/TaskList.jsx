import { useCallback, useMemo, useState } from 'react';
import { useTasks } from '../context/useTasks';
import UncontrolledTaskSearch from './UncontrolledTaskSearch';
import TaskItemPure from './TaskItemPure';

/**
 * Task list view — used with React.lazy: initial JS chunk stays smaller.
 */
function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');

  const onToggle = useCallback(
    (id) => toggleTask(id),
    [toggleTask],
  );
  const onDelete = useCallback(
    (id) => deleteTask(id),
    [deleteTask],
  );

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const q = searchQuery.toLowerCase();
    return tasks.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q)),
    );
  }, [tasks, searchQuery]);

  return (
    <div className="task-list">
      <UncontrolledTaskSearch
        onFilter={(value) => setSearchQuery(value)}
        totalCount={tasks.length}
        visibleCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <p className="task-list__empty">
          {tasks.length === 0
            ? 'No tasks yet. Add one from the New task page.'
            : 'No tasks match your search.'}
        </p>
      ) : (
        <ul className="task-list__ul">
          {filtered.map((task) => (
            <li key={task.id} className="task-list__li">
              <TaskItemPure
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
