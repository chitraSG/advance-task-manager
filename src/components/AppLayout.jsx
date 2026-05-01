import { NavLink, Outlet } from 'react-router-dom';

/**
 * Stateless layout: presentation + outlet; no state or hooks
 * (assignment: identify a stateless component).
 */
function AppLayout() {
  return (
    <div className="shell">
      <header className="header">
        <div className="header__brand">
          <span className="header__logo" aria-hidden>
            ✓
          </span>
          <div>
            <p className="header__title">React Tasks</p>
            <p className="header__tagline">Week 3 — advanced React patterns</p>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav__link${isActive ? ' nav__link--active' : ''}`
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `nav__link${isActive ? ' nav__link--active' : ''}`
            }
          >
            Task list
          </NavLink>
          <NavLink
            to="/add-task"
            className={({ isActive }) =>
              `nav__link${isActive ? ' nav__link--active' : ''}`
            }
          >
            New task
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav__link${isActive ? ' nav__link--active' : ''}`
            }
          >
            About
          </NavLink>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <span>week 3 project on advance react patterns</span>
      </footer>
    </div>
  );
}

export default AppLayout;
