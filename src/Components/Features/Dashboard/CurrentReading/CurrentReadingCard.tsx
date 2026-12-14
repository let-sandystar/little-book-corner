import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import Progressbar from "@/Components/Elements/Progressbar/Progressbar";
import { FinishedBook, ReadingBook } from "@/types/Book.types";
import styles from "./CurrentReadingCard.module.css";
import Pill from "@/Components/Elements/Pill/Pill";
import {
  BookReward,
  NEW_GENRE_BONUS,
  TARGET_DATE_BONUS,
} from "@/utils/points";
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
  const goal = getReadingGoalStatus(readingBook);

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
              Congratulations, you have earned yourself {reward?.points} coins
              to shop for!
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
          {goal && !isFinished && (
            <p className={styles.Goal}>
              {goal.isOverdue
                ? `Your target date ${readingBook.targetDate} has passed. You can change it under Edit book.`
                : `Read ${goal.pagesPerDay} pages per day to finish by ${readingBook.targetDate} (${goal.daysLeft} ${goal.daysLeft === 1 ? "day" : "days"} left) and earn a ${TARGET_DATE_BONUS} coins bonus!`}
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
