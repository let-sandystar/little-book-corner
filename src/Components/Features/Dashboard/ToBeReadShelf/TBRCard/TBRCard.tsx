import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import { TBRBook } from "@/types/Book.types";
import styles from "./TBRCard.module.css";

interface ITBRCardProps {
  Book: TBRBook;
}

const TBRCard = ({ Book }: ITBRCardProps) => {
  return (
    <Card className={styles.TBRCard}>
      <div className={styles.Top}>
        {Book.imgUrl ? (
          <img
            src={Book.imgUrl}
            alt={Book.title}
            className={styles.Img}
            loading="lazy"
          />
        ) : (
          <span className={styles.NoCover} aria-label="missing Book cover">
            No cover
          </span>
        )}
        <div className={styles.Info}>
          <h3 className={styles.Title}>{Book.title}</h3>
          <p>{Book.author}</p>
        </div>
      </div>

      <hr className={styles.Divider} />
      <div className={styles.Actions}>
        <Button
          label="Start reading"
          buttonType="primary"
          type="button"
          size="xsmall"
        />
      </div>
    </Card>
  );
};

export default TBRCard;
