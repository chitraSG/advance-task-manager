# Advanced Task Manager (React Week 3)

Single-page **task manager** that demonstrates **lazy loading and Suspense**, a **higher-order component (HOC)** for task cards, a **`React.PureComponent` list row**, a **class-based error boundary**, a **stateless app shell**, **React Router** navigation, and **controlled** vs **uncontrolled** form inputs. Tasks are saved to **localStorage** in the browser.

## Prerequisites

- **Node.js** 20+ recommended (Vite 8 / plugin may show an engine warning on slightly older 20.x; the app should still run.)

## Install and run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:5173`).

**Production build & preview**

```bash
npm run build
npm run preview
```

## How to use the app

| Route            | What you’ll see |
|------------------|-----------------|
| **Home** (`/`)  | Short intro and stats (open / done / total). |
| **Task list** (`/tasks`) | Tasks loaded via **`React.lazy`**: open DevTools → **Network** and hard-refresh: the list chunk is loaded when you visit this route. A **skeleton** appears until the chunk resolves (**Suspense**). |
| **New task** (`/add-task`) | **Controlled** form: name (required), description, due date, priority. On submit, you’re redirected to the task list. |
| **About** (`/about`) | Checklist of implemented patterns, plus a **safe demo** of the error boundary (error is caught in a **nested** boundary so the rest of the app keeps running). |

**Filtering (uncontrolled):** on the task list, the **keyword filter** is implemented with a **ref** and is **not** one React `useState` per keystroke. Click **Filter** (or press Enter) to apply; compare with the add-task form, which is fully **controlled** from state.

**Dev-only HOC logging:** In development, each task card is wrapped with `withTaskPropsLogger`, which `console.log`s when task props change (see `src/hoc/withTaskPropsLogger.jsx`).

## Where the course requirements live

- **Lazy loading + Suspense** — `src/pages/TasksPage.jsx` (`lazy` import) + `<Suspense>` fallback. Task list code is in `src/components/TaskList.jsx`.
- **HOC** — `src/hoc/withTaskPropsLogger.jsx` + `src/components/Task.jsx` (Task component wrapped).
- **PureComponent** — `src/components/TaskItemPure.jsx` (one row; shallow compare).
- **Stateless components** — `src/components/AppLayout.jsx` (shell + `Outlet` + `NavLink`), `src/pages/PageHeader.jsx` (title/subtitle only).
- **Error boundary (class)** — `src/components/ErrorBoundary.jsx`; root wrap in `src/App.jsx` (nested `ErrorBoundary` on the About page for the throw demo).
- **Routing** — `src/App.jsx` (React Router `Routes` + `AppLayout`).

## Scripts

- `npm run dev` — dev server (HMR).
- `npm run build` — production build to `dist/`.
- `npm run preview` — local preview of the production build.
- `npm run lint` — ESLint.

## License

This sample was built for a **React course assignment**; use or adapt it under your own terms.
