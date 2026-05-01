import AddTaskForm from '../components/AddTaskForm';
import { PageHeader } from './PageHeader';

function AddTaskPage() {
  return (
    <section className="page">
      <PageHeader
        title="New task"
        subtitle="Name, description, and due date are all controlled from React state."
      />
      <div className="card card--form">
        <AddTaskForm />
      </div>
    </section>
  );
}

export default AddTaskPage;
