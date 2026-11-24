import { ICardProps } from "./Card.definition";
import styles from "./Card.module.css";

const Card = ({ children, className }: ICardProps) => {
  return <div className={`${className} ${styles.Card}`}>{children}</div>;
};

export default Card;
