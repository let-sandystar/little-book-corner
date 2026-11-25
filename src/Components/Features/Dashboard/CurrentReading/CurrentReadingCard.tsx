import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import Progressbar from "@/Components/Elements/Progressbar/Progressbar";
import { ReadingBook } from "@/types/Book.types";
import style from "./CurrentReadingCard.module.css";

interface ICurrentReadingCardProps {
  readingBook?: ReadingBook | null;
  onAddBook: () => void;
  onLogProgress: () => void;
  onEdit: () => void;
}

const CurrentReadingCard = ({
  readingBook,
  onAddBook,
  onLogProgress,
  onEdit,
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

  return (
    <Card
      children={
        <>
          {readingBook.genres.map((genre) => (
            <p key={genre}>{genre}</p>
          ))}
          {/* replace with pills later*/}
          {readingBook.imgUrl ? (
            <img
              src={readingBook.imgUrl}
              alt={`Cover of ${readingBook.title}`}
              className={style.Img}
            />
          ) : (
            <div>📚</div>
          )}
          {/* replace with placeholder image*/}
          <h2>{readingBook.title}</h2>
          <p>
            by {readingBook.author} • started reading: {readingBook.startedAt}
          </p>
          <Card
            className={style.Progress}
            children={
              <Progressbar
                barFillType="primary"
                progress={progress}
                statusLabel={`You have read: ${readingBook.currentPage} / ${readingBook.totalPages} pages`}
                statusText={`(${progress}%)`}
              />
            }
          />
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
        </>
      }
    />
  );
};

export default CurrentReadingCard;
