import { ICardProps } from "./Card.definition";
import styles from "./Card.module.css";

const Card = ({ children, className = "", variant = "surface" }: ICardProps) => {
  return (
    <div className={`${styles.Card} ${styles[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
