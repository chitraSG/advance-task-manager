import { withTaskPropsLogger } from '../hoc/withTaskPropsLogger';
import { MemoizedBaseTask } from './BaseTask';

/**
 * HOC-wrapped task card; prop logging runs in dev (see hoc file).
 */
export const Task = withTaskPropsLogger(MemoizedBaseTask);
