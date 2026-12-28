import styles from './ProgressBar.module.css'

interface ProgressProp {
    value: number;
    max: number;
}

export function ProgressBar({value, max}: ProgressProp) {
    const percent = (value/max) * 100
    return (
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${percent}%` }}></div>
      </div>
    );
}