import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import Progressbar from "@/Components/Elements/Progressbar/Progressbar";
import { ReadingBook } from "@/types/Book.types";
import styles from "./CurrentReadingCard.module.css";
import Pill from "@/Components/Elements/Pill/Pill";
import { BookReward, NEW_GENRE_BONUS, TARGET_DATE_BONUS } from "@/utils/points";
import { getReadingGoalStatus } from "@/utils/readingGoal";

interface ICurrentReadingCardProps {
  readingBook?: ReadingBook | null;
  onAddBook: () => void;
  onLogProgress: () => void;
  onEdit: () => void;
  onFinishedBook?: () => void;
  reward?: BookReward | null;
}

const CurrentReadingCard = ({
  readingBook,
  onAddBook,
  onLogProgress,
  onEdit,
  onFinishedBook,
  reward,
}: ICurrentReadingCardProps) => {
  if (!readingBook) {
    return (
      <Card variant="paper" className={styles.Empty}>
        <p className={styles.Eyebrow}>Currently reading</p>
        <h2>No book yet</h2>
        <p>
          You don&apos;t have a book in progress right now. Do you want to add
          one?
        </p>
        <Button label="Add book" onClick={onAddBook} />
      </Card>
    );
  }

  const progress =
    readingBook.totalPages > 0
      ? Math.round((readingBook.currentPage / readingBook.totalPages) * 100)
      : 0;

  const isFinished = progress >= 100;
  const authorText = readingBook.author.join(", ");
  const goal = getReadingGoalStatus(readingBook);

  return (
    <Card
      variant="paper"
      className={`${styles.CurrentReading} ${isFinished ? styles.Finished : ""}`}
    >
      <div className={styles.Cover}>
        {readingBook.imgUrl ? (
          <img
            src={readingBook.imgUrl}
            alt={`Cover of ${readingBook.title}`}
            className={styles.Img}
          />
        ) : (
          <div className={styles.NoCover} aria-hidden="true">
            📚
          </div>
        )}
      </div>

      <div className={styles.Content}>
        <p className={styles.Eyebrow}>Currently reading</p>
        <h2 className={styles.Title}>{readingBook.title}</h2>
        {isFinished ? (
          <p className={styles.InfoText}>
            Congratulations, you have earned yourself {reward?.points} coins to
            shop for!
            {reward?.isNewGenre &&
              ` That includes a ${NEW_GENRE_BONUS} coins bonus for reading your first ${reward.genre} book!`}
            {reward?.isInTime &&
              ` You also reached your target date and got a ${TARGET_DATE_BONUS} coins bonus!`}
          </p>
        ) : (
          <p className={styles.InfoText}>
            by {authorText} • started reading: {readingBook.startedAt}
          </p>
        )}

        <div className={styles.Genres}>
          {readingBook.genres.map((genre) => (
            <Pill key={genre} label={genre} color="secondary" />
          ))}
        </div>

        <div className={styles.Progress}>
          {isFinished ? (
            <Progressbar
              barFillType="success"
              progress={progress}
              statusLabel="You've finished the book!"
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
        </div>

        {goal && !isFinished && (
          <p className={styles.Goal}>
            {goal.isOverdue
              ? `Your target date ${readingBook.targetDate} has passed. You can change it under Edit book.`
              : `Read ${goal.pagesPerDay} pages per day to finish by ${readingBook.targetDate} (${goal.daysLeft} ${goal.daysLeft === 1 ? "day" : "days"} left) and earn a ${TARGET_DATE_BONUS} coins bonus!`}
          </p>
        )}

        <div className="button-group">
          {isFinished ? (
            <Button
              label="Move to finished books"
              type="button"
              buttonType="success"
              onClick={onFinishedBook}
            />
          ) : (
            <Button
              label="Log progress"
              type="button"
              onClick={onLogProgress}
            />
          )}
          <Button
            label="Edit book"
            type="button"
            buttonType="secondary"
            onClick={onEdit}
          />
        </div>
      </div>
    </Card>
  );
};

export default CurrentReadingCard;
