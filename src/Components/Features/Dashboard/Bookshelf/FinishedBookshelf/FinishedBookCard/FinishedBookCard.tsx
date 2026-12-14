import Card from "@/Components/Blocks/Card/Card";
import { FinishedBook } from "@/types/Book.types";
import styles from "./FinishedBookCard.module.css";

interface IFinishedBookCard {
  Book: FinishedBook;
}

const FinishedBookCard = ({ Book }: IFinishedBookCard) => {
  const authorText = Book.author.join(", ");

  return (
    <Card className={styles.FinishedBookCard}>
      <div className={styles.Content}>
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
          <p>Finished: {Book.finishedAt}</p>
          <p>Points: {Book.points}</p>
          {Book.newGenreBonus && <p>New genre bonus!</p>}
          {Book.targetDateBonus && <p>Finished in time bonus!</p>}
        </div>
      </div>
    </Card>
  );
};

export default FinishedBookCard;
