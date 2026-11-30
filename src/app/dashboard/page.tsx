"use client";

import CurrentBookFormModal from "@/Components/Features/Dashboard/CurrentBookFormModal/CurrentBookFormModal";
import LogProgressModal from "@/Components/Features/Dashboard/LogProgressModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Book, ReadingBook } from "@/types/Book.types";
import { useState } from "react";
import ConfirmDeleteModal from "@/Components/Features/Dashboard/ConfirmDeleteModal/ConfirmDeleteModal";
import SearchBookPanel from "@/Components/Features/Dashboard/SearchBookPanel/SearchBookPanel";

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

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setActiveModal("addBook")}
        onLogProgress={() => setActiveModal("logProgress")}
        onEdit={() => setActiveModal("editBook")}
      />

      <CurrentBookFormModal
        show={activeModal === "addBook"}
        onClose={() => setActiveModal(null)}
        onSave={setReadingBook}
      />
      <CurrentBookFormModal
        show={activeModal === "startReading"}
        onClose={() => setActiveModal(null)}
        onSave={setReadingBook}
        defaultBook={bookToStartReading ?? undefined}
      />
      <SearchBookPanel
        onStartReading={(book: Book) => {
          setBookToStartReading({
            ...book,
            currentPage: 0,
            startedAt: new Date().toLocaleDateString("sv-SE"),
          });
          setActiveModal("startReading");
        }}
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
