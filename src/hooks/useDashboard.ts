"use client";

import { useState } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Book, FinishedBook, ReadingBook, TBRBook } from "@/types/Book.types";
import { bookExists } from "@/utils/duplicatesHelper";
import { getBookReward } from "@/utils/points";

type ModalType =
  | "addBook"
  | "addTBR"
  | "logProgress"
  | "editBook"
  | "startReading"
  | "deleteBook"
  | "deleteTBR"
  | null;

const createReadingBook = (book: Book): ReadingBook => ({
  ...book,
  currentPage: 0,
  startedAt: new Date().toLocaleDateString("sv-SE"),
});

export default function useDashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<ReadingBook | null>(
    "currentBook",
    null,
  );
  const [tbrBooks, setTbrBooks] = useLocalStorage<TBRBook[]>("tbrBooks", []);
  const [finishedBooks, setFinishedBooks] = useLocalStorage<FinishedBook[]>(
    "finishedBooks",
    [],
  );
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [bookToStartReading, setBookToStartReading] =
    useState<ReadingBook | null>(null);
  const [tbrBookToDelete, setTbrBookToDelete] = useState<TBRBook | null>(null);

  const addToTBR = (book: Book) => {
    if (bookExists(book.id, tbrBooks)) {
      alert("You already have this book in your TBR shelf");
      return;
    }

    const newTBRBook: TBRBook = {
      ...book,
      addedAt: new Date().toLocaleDateString("sv-SE"),
    };

    setTbrBooks([newTBRBook, ...tbrBooks]);
  };

  const requestRemoveTBR = (book: TBRBook) => {
    setTbrBookToDelete(book);
    setActiveModal("deleteTBR");
  };

  const confirmRemoveTBR = () => {
    if (!tbrBookToDelete) {
      return;
    }

    setTbrBooks(tbrBooks.filter((book) => book.id !== tbrBookToDelete.id));
    setTbrBookToDelete(null);
    setActiveModal(null);
  };

  const startReadingFromTBR = (book: TBRBook) => {
    setBookToStartReading(createReadingBook(book));
    setActiveModal("startReading");
  };

  const startReadingFromBook = (book: Book) => {
    setBookToStartReading(createReadingBook(book));
    setActiveModal("startReading");
  };

  const replaceReadingBook = (book: ReadingBook) => {
    const remainingTBR = tbrBooks.filter((tbrBook) => tbrBook.id !== book.id);

    if (readingBook && readingBook.id !== book.id) {
      const previousBook: TBRBook = {
        ...readingBook,
        addedAt: new Date().toLocaleDateString("sv-SE"),
      };
      setTbrBooks([previousBook, ...remainingTBR]);
    } else {
      setTbrBooks(remainingTBR);
    }

    setReadingBook(book);
  };

  const saveStartedBook = (book: ReadingBook) => {
    replaceReadingBook(book);
  };

  const saveNewBook = (book: ReadingBook) => {
    if (activeModal === "addTBR") {
      addToTBR(book);
    } else {
      replaceReadingBook(book);
    }
  };

  const finishReading = () => {
    if (!readingBook) {
      return;
    }

    const reward = getBookReward(readingBook, finishedBooks);

    const finishedBook: FinishedBook = {
      ...readingBook,
      finishedAt: new Date().toLocaleDateString("sv-SE"),
      points: reward.points,
      newGenreBonus: reward.isNewGenre,
      targetDateBonus: reward.isInTime,
    };

    if (bookExists(finishedBook.id, finishedBooks)) {
      alert("You have already read this book and earned points for it");
      return;
    }

    setFinishedBooks([finishedBook, ...finishedBooks]);
    setReadingBook(null);
  };

  const readingBookReward = readingBook
    ? getBookReward(readingBook, finishedBooks)
    : null;

  const totalPoints = finishedBooks.reduce((sum, book) => sum + book.points, 0);

  const deleteReadingBook = () => {
    setReadingBook(null);
    setActiveModal(null);
  };

  return {
    activeModal,
    addToTBR,
    bookToStartReading,
    closeModal: () => setActiveModal(null),
    confirmRemoveTBR,
    deleteReadingBook,
    finishReading,
    readingBookReward,
    finishedBooks,
    openModal: setActiveModal,
    readingBook,
    requestRemoveTBR,
    saveNewBook,
    saveStartedBook,
    startReadingFromBook,
    startReadingFromTBR,
    tbrBookToDelete,
    tbrBooks,
    setReadingBook,
    totalPoints,
  };
}
