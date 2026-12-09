import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import Progressbar from "@/Components/Elements/Progressbar/Progressbar";
import { FinishedBook, ReadingBook } from "@/types/Book.types";
import styles from "./CurrentReadingCard.module.css";
import Pill from "@/Components/Elements/Pill/Pill";

interface ICurrentReadingCardProps {
  readingBook?: ReadingBook | null;
  onAddBook: () => void;
  onLogProgress: () => void;
  onEdit: () => void;
  onFinishedBook?: () => void;
}

const CurrentReadingCard = ({
  readingBook,
  onAddBook,
  onLogProgress,
  onEdit,
  onFinishedBook,
}: ICurrentReadingCardProps) => {
  if (!readingBook) {
    return (
      <>
        <Card
          children={
            <>
              <h2>Current book</h2>
              <p>
                You don't have a book in progress right now. Do you want to add
                one?
              </p>
              <Button label="Add book" onClick={onAddBook} />
            </>
          }
        />
      </>
    );
  }

  const progress = Math.round(
    (readingBook.currentPage / readingBook.totalPages) * 100,
  );

  const isFinished = progress >= 100;
  const authorText = readingBook.author.join(", ");

  return (
    <Card
      className={isFinished ? `${styles.Finished}` : ""}
      children={
        <>
          <div className={styles.Genres}>
            {readingBook.genres.map((genre) => (
              <Pill key={genre} label={genre} color="secondary" />
            ))}
          </div>
          {readingBook.imgUrl ? (
            <img
              src={readingBook.imgUrl}
              alt={`Cover of ${readingBook.title}`}
              className={styles.Img}
            />
          ) : (
            <div>📚</div>
          )}
          {/* replace with placeholder image*/}
          <h2>{readingBook.title}</h2>
          {isFinished ? (
            <p className={styles.InfoText}>
              congratulations, you have earned yourself ... points to shop for!
            </p>
          ) : (
            <p className={styles.InfoText}>
              by {authorText} • started reading: {readingBook.startedAt}
            </p>
          )}
          <Card
            className={styles.Progress}
            children={
              <>
                {isFinished ? (
                  <Progressbar
                    barFillType="success"
                    progress={progress}
                    statusLabel={`You've finished the book!`}
                    statusText={`(${progress}%)`}
                  />
                ) : (
                  <Progressbar
                    barFillType="primary"
                    progress={progress}
                    statusLabel={`You have read: ${readingBook.currentPage} / ${readingBook.totalPages} pages`}
                    statusText={`(${progress}%)`}
                  />
                )}
              </>
            }
          />
          {isFinished ? (
            <div className="button-group">
              <Button
                label="Move to finished books"
                type="button"
                buttonType="success"
                onClick={onFinishedBook}
              />
              <Button
                label="Edit book"
                type="button"
                buttonType="secondary"
                onClick={onEdit}
              />
            </div>
          ) : (
            <div className="button-group">
              <Button
                label="Log progress"
                type="button"
                onClick={onLogProgress}
              />
              <Button
                label="Edit book"
                type="button"
                buttonType="secondary"
                onClick={onEdit}
              />
            </div>
          )}
        </>
      }
    />
  );
};

export default CurrentReadingCard;
