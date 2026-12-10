import { ICurrencyProps } from "./Currency.definition";
import styles from "./Currency.module.css";

const Currency = ({ amount, size = "medium" }: ICurrencyProps) => {
  return (
    <span className={`${styles.Currency} ${styles[size]}`}>
      <img
        src="/inventory/sands_coin.png"
        alt="coin icon"
        aria-hidden="true"
        className={styles.Coin}
      />
      <span>
        {amount} <span className={styles.VisuallyHidden}>coins</span>
      </span>
    </span>
  );
};

export default Currency;
