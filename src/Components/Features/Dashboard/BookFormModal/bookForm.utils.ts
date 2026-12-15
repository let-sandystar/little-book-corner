import { getBookGenre } from "@/data/genres";
import { CurrentBookForm, ReadingBook } from "@/types/Book.types";

export const getFormValues = (book: ReadingBook): CurrentBookForm => ({
  title: book.title,
  author: book.author.join(", "),
  pages: book.totalPages,
  genre: getBookGenre(book.genres),
  startedAt: book.startedAt,
  targetDate: book.targetDate,
  currentPage: book.currentPage,
  image: book.imgUrl,
});

export const formValuesToBook = (
  data: CurrentBookForm,
  imageUrl: string | undefined,
  existingBook?: ReadingBook,
): ReadingBook => ({
  id: existingBook?.id ?? crypto.randomUUID(),
  title: data.title,
  author: data.author.split(",").map((author) => author.trim()),
  imgUrl: imageUrl,
  totalPages: data.pages,
  genres: data.genre ? [data.genre] : [],
  currentPage: data.currentPage || 0,
  startedAt: data.startedAt || new Date().toLocaleDateString("sv-SE"),
  targetDate: data.targetDate || undefined,
});
