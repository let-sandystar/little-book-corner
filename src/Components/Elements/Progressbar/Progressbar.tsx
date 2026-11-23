import { IProgressbarProps } from "./Progressbar.definition";
import styles from "./Progressbar.module.css";

const Progressbar = ({
  statusLabel,
  statusText,
  progress,
  barFillType,
}: IProgressbarProps) => {
  return (
    <div className={styles.Container}>
      <div className={styles.Header}>
        <h3>{statusLabel}</h3>
        <p>{statusText}</p>
      </div>
      <div className={styles.Bar}>
        <div
          className={`${styles.Fill} ${styles[barFillType]}`}
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        />
      </div>
    </div>
  );
};

export default Progressbar;
