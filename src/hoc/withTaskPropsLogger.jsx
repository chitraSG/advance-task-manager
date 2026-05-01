import { useEffect } from 'react';

/**
 * HOC: augments a task row component with development-time prop logging
 * to illustrate cross-cutting concerns (assignment: HOC on Task).
 */
export function withTaskPropsLogger(WrappedComponent) {
  const displayName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithTaskPropsLogger(props) {
    useEffect(() => {
      if (import.meta.env.DEV) {
        console.log(`[HOC:Task] ${displayName}`, {
          taskId: props.task?.id,
          name: props.task?.name,
          done: props.task?.done,
        });
      }
    }, [props.task?.id, props.task?.name, props.task?.done]);

    return <WrappedComponent {...props} />;
  }

  WithTaskPropsLogger.displayName = `withTaskPropsLogger(${displayName})`;
  return WithTaskPropsLogger;
}
