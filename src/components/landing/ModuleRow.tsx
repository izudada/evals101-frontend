import { Link } from 'react-router';
import styles from './ModuleRow.module.css'

interface ModuleProps {
  id: number;
  title: string;
  summary: string;
  minute: number;
  slug: string;
}

export function ModuleRow({ id, title, summary, minute, slug }: ModuleProps) {
  return (
    <Link to={`/modules/${slug}`} className={styles.row}>
      <span className={styles.meta}>{String(id).padStart(2, "0")}</span>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
      </div>
      <span className={styles.meta}>{minute} MIN</span>
    </Link>
  );
}
