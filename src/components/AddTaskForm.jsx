import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/useTasks';

const initial = {
  name: '',
  description: '',
  dueDate: '',
  priority: 'normal',
};

/**
 * All fields are controlled: single object state, validated on submit.
 */
function AddTaskForm() {
  const { addTask } = useTasks();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState(false);

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!form.name.trim()) return;
    addTask(form);
    setForm(initial);
    setTouched(false);
    navigate('/tasks');
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__row">
        <label htmlFor="name" className="form__label">
          Task name
        </label>
        <input
          id="name"
          className="input"
          value={form.name}
          onChange={update('name')}
          autoComplete="off"
          required
          aria-invalid={touched && !form.name.trim()}
        />
        {touched && !form.name.trim() ? (
          <p className="form__error" role="status">
            Name is required.
          </p>
        ) : null}
      </div>

      <div className="form__row">
        <label htmlFor="description" className="form__label">
          Description
        </label>
        <textarea
          id="description"
          className="input input--area"
          rows={4}
          value={form.description}
          onChange={update('description')}
          placeholder="What needs to be done?"
        />
      </div>

      <div className="form__row form__row--inline">
        <div className="form__field">
          <label htmlFor="dueDate" className="form__label">
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            className="input"
            value={form.dueDate}
            onChange={update('dueDate')}
          />
        </div>
        <div className="form__field">
          <label htmlFor="priority" className="form__label">
            Priority
          </label>
          <select
            id="priority"
            className="input"
            value={form.priority}
            onChange={update('priority')}
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary">
          Add task
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setForm(initial);
            setTouched(false);
          }}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;
