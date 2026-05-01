import { Link } from 'react-router-dom';
import { useTasks } from '../context/useTasks';

/**
 * Home route — quick stats and navigation (uses context for read-only data).
 */
function HomePage() {
  const { tasks } = useTasks();
  const open = tasks.filter((t) => !t.done).length;
  const done = tasks.length - open;

  return (
    <section className="page home">
      <div className="home__hero">
        <h1 className="home__title">Stay on top of what matters lavanaya</h1>
        <p className="home__lead">
          A focused task board with lazy-loaded lists, error boundaries, and
          a fully controlled add form — built for the Week 3 advanced React
          assignment.
        </p>
        <div className="home__cta">
          <Link to="/add-task" className="btn btn--primary">
            New task
          </Link>
          <Link to="/tasks" className="btn btn--secondary">
            View all tasks
          </Link>
        </div>
      </div>
      <div className="home__grid">
        <div className="card stat">
          <p className="stat__value">{tasks.length}</p>
          <p className="stat__label">Total</p>
        </div>
        <div className="card stat">
          <p className="stat__value">{open}</p>
          <p className="stat__label">Open</p>
        </div>
        <div className="card stat">
          <p className="stat__value">{done}</p>
          <p className="stat__label">Done</p>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
