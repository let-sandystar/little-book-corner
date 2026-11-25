"use client";

import CurrentBookFormModal from "@/Components/Features/Dashboard/CurrentBookFormModal/CurrentBookFormModal";
import LogProgressModal from "@/Components/Features/Dashboard/AddPagesModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { ReadingBook } from "@/types/Book.types";
import { useState } from "react";

export default function Dashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<ReadingBook | null>(
    "currentBook",
    null,
  );

  type ModalType = "addBook" | "logProgress" | "editBook" | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);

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
        onDelete={() => setReadingBook(null)}
      />

      {readingBook && (
        <>
          <CurrentBookFormModal
            show={activeModal === "editBook"}
            onClose={() => setActiveModal(null)}
            onSave={setReadingBook}
            defaultBook={readingBook}
            onDelete={() => setReadingBook(null)}
          />

          <LogProgressModal
            show={activeModal === "logProgress"}
            onClose={() => setActiveModal(null)}
            onSave={setReadingBook}
            readingBook={readingBook}
          />
        </>
      )}
    </main>
  );
}
