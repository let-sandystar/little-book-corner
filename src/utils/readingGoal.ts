import { ReadingBook } from "@/types/Book.types";

export const today = () => new Date().toLocaleDateString("sv-SE");

const daysBetween = (from: string, to: string) => {
  const [fromYear, fromMonth, fromDay] = from.split("-").map(Number);
  const [toYear, toMonth, toDay] = to.split("-").map(Number);
  const msPerDay = 1000 * 60 * 60 * 24;

  return Math.round(
    (Date.UTC(toYear, toMonth - 1, toDay) -
      Date.UTC(fromYear, fromMonth - 1, fromDay)) /
      msPerDay,
  );
};

export interface ReadingGoalStatus {
  daysLeft: number;
  pagesLeft: number;
  pagesPerDay: number;
  isOverdue: boolean;
}

export const getReadingGoalStatus = (
  book: ReadingBook,
  currentDate = today(),
): ReadingGoalStatus | null => {
  if (!book.targetDate) {
    return null;
  }

  const pagesLeft = Math.max(book.totalPages - book.currentPage, 0);
  const daysLeft = daysBetween(currentDate, book.targetDate) + 1;
  const isOverdue = daysLeft < 1;

  return {
    daysLeft: Math.max(daysLeft, 0),
    pagesLeft,
    pagesPerDay: isOverdue ? pagesLeft : Math.ceil(pagesLeft / daysLeft),
    isOverdue,
  };
};

export const isFinishedInTime = (book: ReadingBook, currentDate = today()) =>
  !!book.targetDate && currentDate <= book.targetDate;
