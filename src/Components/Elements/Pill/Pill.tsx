import styles from "./Pill.module.css";
import { IPillProps } from "./Pill.definition";

const Pill = ({ label, color }: IPillProps) => {
  return (
    <span className={`${styles.Pill} ${styles[color ?? "default"]}`}>
      {label}
    </span>
  );
};

export default Pill;
