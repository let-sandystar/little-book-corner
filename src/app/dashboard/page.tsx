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
  const [showModal, setShowModal] = useState(false);
  const [showLogProgressModal, setShowLogProgressModal] = useState(false);

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setShowModal(true)}
        onLogProgress={() => setShowLogProgressModal(true)}
      />

      <AddBookModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={setReadingBook}
      />

      {readingBook && (
        <LogProgressModal
          show={showLogProgressModal}
          onClose={() => setShowLogProgressModal(false)}
          onSave={setReadingBook}
          readingBook={readingBook}
        />
      )}
    </main>
  );
}
