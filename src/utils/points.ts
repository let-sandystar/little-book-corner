import { Genre, getBookGenre } from "@/data/genres";
import { FinishedBook, ReadingBook } from "@/types/Book.types";
import { isFinishedInTime } from "@/utils/readingGoal";

export const POINTS_PER_BOOK = 30;
export const NEW_GENRE_BONUS = 20;
export const TARGET_DATE_BONUS = 20;

export interface BookReward {
  genre: Genre;
  isNewGenre: boolean;
  isInTime: boolean;
  points: number;
}

export const getBookReward = (
  book: ReadingBook,
  finishedBooks: FinishedBook[],
): BookReward => {
  const genre = getBookGenre(book.genres);
  const isNewGenre = !finishedBooks.some(
    (finishedBook) => getBookGenre(finishedBook.genres) === genre,
  );

  const isInTime = isFinishedInTime(book);

  return {
    genre,
    isNewGenre,
    isInTime,
    points:
      POINTS_PER_BOOK +
      (isNewGenre ? NEW_GENRE_BONUS : 0) +
      (isInTime ? TARGET_DATE_BONUS : 0),
  };
};
