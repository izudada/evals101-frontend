import { ProgressBar } from '../ui/ProgressBar';
import styles from './ProgressCard.module.css'

interface ProgressProps{
    completed: number;
    total: number;
}


export function ProgressCard({completed, total}: ProgressProps){
    return (
      <section className={styles.card}>
        <p className={styles.label}>Your progress</p>
        <h2 className={styles.count}>
          {completed}
          <span> / {total}</span>
        </h2>
        <ProgressBar value={completed} max={total} />
        <p className={styles.note}>Finish a module's quiz to mark it done.</p>
        <p className={styles.note}>
          Saved on this device only. <a href="/signin"> Sign in </a> to keep it
          everywhere.
        </p>
      </section>
    );
}