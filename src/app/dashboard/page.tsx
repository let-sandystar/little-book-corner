"use client";
import AddBookModal from "@/Components/Features/Dashboard/AddBookModal/AddBookModal";
import LogProgressModal from "@/Components/Features/Dashboard/AddPagesModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { ReadingBook } from "@/types/Book.types";
import { useState } from "react";

export default function Dashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<
    ReadingBook | undefined
  >("currentBook", undefined);

  type ModalType = "addBook" | "logProgress" | "editBook" | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setActiveModal("addBook")}
        onLogProgress={() => setActiveModal("logProgress")}
      />

      <AddBookModal
        show={activeModal === "addBook"}
        onClose={() => setActiveModal(null)}
        onSave={setReadingBook}
      />

      {readingBook && (
        <LogProgressModal
          show={activeModal === "logProgress"}
          onClose={() => setActiveModal(null)}
          onSave={setReadingBook}
          readingBook={readingBook}
        />
      )}
    </main>
  );
}
