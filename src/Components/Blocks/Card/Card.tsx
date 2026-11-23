import { ICardProps } from "./Card.definition";
import styles from "./Card.module.css";

const Card = ({ children }: ICardProps) => {
  return <div className={styles.Card}>{children}</div>;
};

export default Card;
