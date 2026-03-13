import { useState } from 'react';
import { Card } from '../components/Card/Card';
import { StatusBadge } from '../components/StatusBadge/StatusBadge';
import { Button } from '../components/Button/Button';
import { sampleTasks } from '../data/tasks';
import type { Task, TaskStatus } from '../types/task';
import styles from './Dashboard.module.css';

const statusOrder: TaskStatus[] = ['open', 'in-progress', 'review', 'resolved'];

export function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  const counts = statusOrder.reduce(
    (acc, s) => ({ ...acc, [s]: tasks.filter((t) => t.status === s).length }),
    {} as Record<TaskStatus, number>,
  );

  const advanceStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = statusOrder.indexOf(t.status);
        if (idx < statusOrder.length - 1) {
          return { ...t, status: statusOrder[idx + 1] };
        }
        return t;
      }),
    );
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>TaskFlow</h1>
        <p className={styles.subtitle}>Sprint Board</p>
      </header>

      <div className={styles.stats}>
        {statusOrder.map((s) => (
          <Card key={s}>
            <div className={styles.statCard}>
              <StatusBadge status={s} />
              <span className={styles.statCount}>{counts[s]}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.filters}>
        <Button
          variant={filter === 'all' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </Button>
        {statusOrder.map((s) => (
          <Button
            key={s}
            variant={filter === s ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter(s)}
          >
            {s} ({counts[s]})
          </Button>
        ))}
      </div>

      <div className={styles.taskList}>
        {filtered.map((task) => (
          <Card key={task.id}>
            <div className={styles.taskRow}>
              <div className={styles.taskInfo}>
                <span className={styles.taskId}>{task.id}</span>
                <strong>{task.title}</strong>
                <span className={styles.assignee}>{task.assignee}</span>
              </div>
              <div className={styles.taskActions}>
                <StatusBadge status={task.status} />
                {task.status !== 'resolved' && (
                  <Button size="sm" onClick={() => advanceStatus(task.id)}>
                    Advance
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
