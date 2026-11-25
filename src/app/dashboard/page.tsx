"use client";
import AddBookModal from "@/Components/Features/Dashboard/AddBookModal/AddBookModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import { ReadingBook } from "@/types/Book.types";
import { useState } from "react";

export default function Dashboard() {
  const [readingBook, setReadingBook] = useLocalStorage<
    ReadingBook | undefined
  >("currentBook", undefined);
  const [showModal, setShowModal] = useState(false);

  return (
    <main>
      <h1>Dashboard</h1>
      <CurrentReadingCard
        readingBook={readingBook}
        onAddBook={() => setShowModal(true)}
      />

      <AddBookModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={setReadingBook}
      />
    </main>
  );
}
