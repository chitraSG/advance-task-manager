import { useRef } from 'react';

/**
 * Uncontrolled input pattern: the DOM holds the value until the user
 * applies the filter, contrasting with the fully controlled Add task form.
 */
function UncontrolledTaskSearch({ onFilter, totalCount, visibleCount }) {
  const inputRef = useRef(null);

  const apply = () => {
    onFilter(inputRef.current?.value ?? '');
  };

  return (
    <div className="uncontrolled-search">
      <div className="uncontrolled-search__row">
        <input
          ref={inputRef}
          type="search"
          className="input uncontrolled-search__input"
          placeholder="Filter by keyword (uncontrolled)…"
          defaultValue=""
          onKeyDown={(e) => {
            if (e.key === 'Enter') apply();
          }}
          aria-label="Filter tasks by keyword"
        />
        <button type="button" className="btn btn--secondary" onClick={apply}>
          Filter
        </button>
        <span className="uncontrolled-search__meta">
          Showing {visibleCount} of {totalCount}
        </span>
      </div>
      <p className="uncontrolled-search__hint">
        This search uses a ref and is not bound to React state on every
        keystroke (uncontrolled), unlike the add-task form.
      </p>
    </div>
  );
}

export default UncontrolledTaskSearch;
