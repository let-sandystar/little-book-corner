"use client";

import CurrentBookFormModal from "@/Components/Features/Dashboard/CurrentBookFormModal/CurrentBookFormModal";
import LogProgressModal from "@/Components/Features/Dashboard/LogProgressModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Book, ReadingBook, TBRBook } from "@/types/Book.types";
import { useState } from "react";
import ConfirmDeleteModal from "@/Components/Features/Dashboard/ConfirmDeleteModal/ConfirmDeleteModal";
import AddCurrentBookModal from "@/Components/Features/Dashboard/AddCurrentBookModal/AddCurrentBookModal";
import ToBeReadShelf from "@/Components/Features/Dashboard/ToBeReadShelf/ToBeReadShelf";
import Card from "@/Components/Blocks/Card/Card";

export default function Dashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<ReadingBook | null>(
    "currentBook",
    null,
  );

  type ModalType =
    | "addBook"
    | "logProgress"
    | "editBook"
    | "startReading"
    | "deleteBook"
    | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [bookToStartReading, setBookToStartReading] =
    useState<ReadingBook | null>(null);
  const [tbrBooks, setTbrBooks] = useLocalStorage<TBRBook[]>("tbrBooks", []);

  const addToTBR = (book: Book) => {
    const newTBRBook: TBRBook = {
      ...book,
      addedAt: new Date().toLocaleDateString("sv-SE"),
    };

    setTbrBooks([...tbrBooks, newTBRBook]);
  };

  const startReadingFromTBR = (book: TBRBook) => {
    setBookToStartReading({
      ...book,
      currentPage: 0,
      startedAt: new Date().toLocaleDateString("sv-SE"),
    });

    setActiveModal("startReading");
  };

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setActiveModal("addBook")}
        onLogProgress={() => setActiveModal("logProgress")}
        onEdit={() => setActiveModal("editBook")}
      />

      <ToBeReadShelf TBRBooks={tbrBooks} onStartReading={startReadingFromTBR} />

      <CurrentBookFormModal
        show={activeModal === "startReading"}
        onClose={() => setActiveModal(null)}
        onSave={(book) => {
          setReadingBook(book);
          setTbrBooks(tbrBooks.filter((tbrBook) => tbrBook.id !== book.id));
        }}
        defaultBook={bookToStartReading ?? undefined}
      />

      <AddCurrentBookModal
        show={activeModal === "addBook"}
        onClose={() => setActiveModal(null)}
        onSave={setReadingBook}
        onStartReading={(book: Book) => {
          setBookToStartReading({
            ...book,
            currentPage: 0,
            startedAt: new Date().toLocaleDateString("sv-SE"),
          });
          setActiveModal("startReading");
        }}
        onAddTBR={addToTBR}
      />

      {readingBook && (
        <>
          <CurrentBookFormModal
            show={activeModal === "editBook"}
            onClose={() => setActiveModal(null)}
            onSave={setReadingBook}
            defaultBook={readingBook}
            onDelete={() => setActiveModal("deleteBook")}
          />

          <LogProgressModal
            show={activeModal === "logProgress"}
            onClose={() => setActiveModal(null)}
            onSave={setReadingBook}
            readingBook={readingBook}
          />

          <ConfirmDeleteModal
            object={readingBook?.title}
            show={activeModal === "deleteBook"}
            onClose={() => setActiveModal(null)}
            onConfirm={() => {
              setReadingBook(null);
              setActiveModal(null);
            }}
          />
        </>
      )}
    </main>
  );
}
