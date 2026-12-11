import { Genre, getBookGenre } from "@/data/genres";
import { Book, FinishedBook } from "@/types/Book.types";

export const POINTS_PER_BOOK = 30;
export const NEW_GENRE_BONUS = 20;

export interface BookReward {
  genre: Genre;
  isNewGenre: boolean;
  points: number;
}

export const getBookReward = (
  book: Book,
  finishedBooks: FinishedBook[],
): BookReward => {
  const genre = getBookGenre(book.genres);
  const isNewGenre = !finishedBooks.some(
    (finishedBook) => getBookGenre(finishedBook.genres) === genre,
  );

  return {
    genre,
    isNewGenre,
    points: POINTS_PER_BOOK + (isNewGenre ? NEW_GENRE_BONUS : 0),
  };
};
