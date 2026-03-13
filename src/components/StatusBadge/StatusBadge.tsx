import type { TaskStatus } from '../../types/task';
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
  status: TaskStatus;
}

const labels: Record<TaskStatus, string> = {
  'open': 'Open',
  'in-progress': 'In Progress',
  'review': 'Review',
  'resolved': 'Resolved',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
