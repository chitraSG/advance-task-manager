import { PureComponent } from 'react';
import { Task } from './Task';

/**
 * PureComponent: re-renders only when task identity, done state, or
 * toggle/delete handlers change (shallow compare) — good for list rows.
 */
export default class TaskItemPure extends PureComponent {
  render() {
    const { task, onToggle, onDelete } = this.props;
    return <Task task={task} onToggle={onToggle} onDelete={onDelete} />;
  }
}
