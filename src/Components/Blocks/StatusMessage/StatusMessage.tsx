import Button from "@/Components/Elements/Button/Button";
import type { IStatusMessageProps } from "./StatusMessage.definition";
import styles from "./StatusMessage.module.css";

const StatusMessage = ({
  title,
  text,
  theme,
  buttonLabel,
  onClick,
  buttonVisibile,
}: IStatusMessageProps) => {
  return (
    <div className={`${styles.StatusMessage} ${styles["theme-" + theme]}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{text}</p>
      </div>
      {buttonVisibile && (
        <Button label={buttonLabel} onClick={onClick} buttonType={theme} />
      )}
    </div>
  );
};

export default StatusMessage;
