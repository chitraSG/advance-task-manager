import { useState } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import { PageHeader } from './PageHeader';

/**
 * Renders a subtree error to demonstrate a local error boundary
 * (global boundary still wraps the app in App.jsx).
 */
function IntentionalCrash() {
  const [crash, setCrash] = useState(false);
  if (crash) {
    throw new Error('Demo: intentional error for the ErrorBoundary');
  }
  return (
    <button
      type="button"
      className="btn btn--secondary"
      onClick={() => setCrash(true)}
    >
      Throw error in this section
    </button>
  );
}

function AboutPage() {
  return (
    <section className="page about">
      <PageHeader
        title="About this app"
        subtitle="Week 3 — advanced patterns"
      />
      <ul className="about__list card">
        <li>
          <strong>React.lazy + Suspense</strong> — Task list chunk loads on
          demand; see the skeleton while it resolves.
        </li>
        <li>
          <strong>HOC</strong> — <code>withTaskPropsLogger</code> wraps each
          task card and logs prop updates in development.
        </li>
        <li>
          <strong>PureComponent</strong> — <code>TaskItemPure</code> optimizes
          list rows with shallow prop comparison.
        </li>
        <li>
          <strong>Stateless</strong> — <code>AppLayout</code> and{' '}
          <code>PageHeader</code> are presentational; no state or data hooks.
        </li>
        <li>
          <strong>Error boundary (class component)</strong> — Wraps the main
          tree in <code>App.jsx</code>; a nested boundary contains the button
          below.
        </li>
        <li>
          <strong>Forms</strong> — Add task uses controlled fields; the task
          list filter is an uncontrolled search (ref) for comparison.
        </li>
        <li>
          <strong>React Router</strong> — Home, Task list, New task, and About.
        </li>
      </ul>
      <div className="about__demo">
        <p className="about__demo-title">Error boundary (nested)</p>
        <ErrorBoundary>
          <IntentionalCrash />
        </ErrorBoundary>
      </div>
    </section>
  );
}

export default AboutPage;
