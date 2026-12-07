"use client";

import BookFormModal from "@/Components/Features/Dashboard/BookFormModal/BookFormModal";
import LogProgressModal from "@/Components/Features/Dashboard/LogProgressModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Book, FinishedBook, ReadingBook, TBRBook } from "@/types/Book.types";
import { useState } from "react";
import ConfirmDeleteModal from "@/Components/Features/Dashboard/ConfirmDeleteModal/ConfirmDeleteModal";
import AddBookModal from "@/Components/Features/Dashboard/AddBookModal/AddBookModal";
import ToBeReadShelf from "@/Components/Features/Dashboard/Bookshelf/ToBeReadShelf/ToBeReadShelf";
import FinishedBookshelf from "@/Components/Features/Dashboard/Bookshelf/FinishedBookshelf/FinishedBookshelf";
import Bookshelf from "@/Components/Features/Dashboard/Bookshelf/Bookshelf";

export default function Dashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<ReadingBook | null>(
    "currentBook",
    null,
  );

  type ModalType =
    | "addBook"
    | "addTBR"
    | "logProgress"
    | "editBook"
    | "startReading"
    | "deleteBook"
    | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [bookToStartReading, setBookToStartReading] =
    useState<ReadingBook | null>(null);
  const [tbrBooks, setTbrBooks] = useLocalStorage<TBRBook[]>("tbrBooks", []);
  const [finishedBooks, setFinishedBooks] = useLocalStorage<FinishedBook[]>(
    "finishedBooks",
    [],
  );

  const addToTBR = (book: Book) => {
    const newTBRBook: TBRBook = {
      id: book.id,
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      releaseDate: book.releaseDate,
      totalPages: book.totalPages,
      imgUrl: book.imgUrl,
      genres: book.genres,
      description: book.description,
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

  const handleFinishedBook = () => {
    if (!readingBook) {
      return;
    }

    const finishedBook: FinishedBook = {
      ...readingBook,
      finishedAt: new Date().toLocaleDateString("sv-SE"),
      points: 100,
    };

    setFinishedBooks([...finishedBooks, finishedBook]);

    setReadingBook(null);

    console.log("FINSHED BOOK:", finishedBook);
  };

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setActiveModal("addBook")}
        onLogProgress={() => setActiveModal("logProgress")}
        onEdit={() => setActiveModal("editBook")}
        onFinishedBook={handleFinishedBook}
      />

      <Bookshelf
        TBRBooks={tbrBooks}
        onStartReading={startReadingFromTBR}
        onAddBook={() => setActiveModal("addTBR")}
        FinishedBooks={finishedBooks}
      />

      <BookFormModal
        show={activeModal === "startReading"}
        onClose={() => setActiveModal(null)}
        onSave={(book) => {
          setReadingBook(book);
          setTbrBooks(tbrBooks.filter((tbrBook) => tbrBook.id !== book.id));
        }}
        mode="current"
        defaultBook={bookToStartReading ?? undefined}
      />

      <AddBookModal
        show={activeModal === "addBook" || activeModal === "addTBR"}
        mode={activeModal === "addTBR" ? "tbr" : "current"}
        onClose={() => setActiveModal(null)}
        onSave={(book) => {
          if (activeModal === "addTBR") {
            addToTBR(book);
          } else {
            setReadingBook(book);
          }
        }}
        onStartReading={(book: Book) => {
          setBookToStartReading({
            ...book,
            currentPage: 0,
            startedAt: new Date().toLocaleDateString("sv-SE"),
          });
          setActiveModal("startReading");
        }}
        onAddTBR={(book) => {
          addToTBR(book);
          setActiveModal(null);
        }}
      />

      {readingBook && (
        <>
          <BookFormModal
            show={activeModal === "editBook"}
            onClose={() => setActiveModal(null)}
            onSave={setReadingBook}
            mode="current"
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
