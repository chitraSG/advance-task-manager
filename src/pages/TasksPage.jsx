import { lazy, Suspense } from 'react';
import { PageHeader } from './PageHeader';

const TaskList = lazy(() => import('../components/TaskList'));

function ListFallback() {
  return (
    <div className="skeleton" aria-hidden>
      <div className="skeleton__bar skeleton__bar--title" />
      <div className="skeleton__row" />
      <div className="skeleton__row" />
      <div className="skeleton__row skeleton__row--short" />
    </div>
  );
}

/**
 * TaskList is lazy-loaded per assignment; Suspense provides the loading UI.
 */
function TasksPage() {
  return (
    <section className="page">
      <PageHeader
        title="Task list"
        subtitle="Loaded with React.lazy — check the network tab for a separate chunk."
      />
      <Suspense fallback={<ListFallback />}>
        <TaskList />
      </Suspense>
    </section>
  );
}

export default TasksPage;
