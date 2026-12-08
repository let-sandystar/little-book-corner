import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import { TBRBook } from "@/types/Book.types";
import styles from "./TBRCard.module.css";

interface ITBRCardProps {
  Book: TBRBook;
  onStartReading: (book: TBRBook) => void;
  onDelete?: () => void;
}

const TBRCard = ({ Book, onStartReading, onDelete }: ITBRCardProps) => {
  const authorText = Book.author.join(", ");

  return (
    <Card className={styles.TBRCard}>
      <div className={styles.Top}>
        {Book.imgUrl ? (
          <img
            src={Book.imgUrl}
            alt={`cover of ${Book.title}`}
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
          <p className={styles.Author}>{authorText}</p>
          <p>added: {Book.addedAt}</p>
        </div>
      </div>

      <hr className={styles.Divider} />
      <div className={styles.Actions}>
        <Button
          label="Start reading"
          buttonType="primary"
          type="button"
          size="xsmall"
          onClick={() => onStartReading(Book)}
        />
        {onDelete && (
          <Button
            label="Remove"
            buttonType="danger"
            type="button"
            size="xsmall"
            onClick={() => {
              onDelete();
            }}
          />
        )}
      </div>
    </Card>
  );
};

export default TBRCard;
