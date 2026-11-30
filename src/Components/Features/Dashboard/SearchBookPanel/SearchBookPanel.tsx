"use client";

import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import styles from "./SearchBookPanel.module.css";
import { searchBooks } from "@/lib/GoogleAPI";
import { Book } from "@/types/Book.types";
import { useState } from "react";
import { useForm } from "react-hook-form";
import PreviewBook from "../PreviewBook/PreviewBook";

interface ISearchBookPanelProps {
  onStartReading: (book: Book) => void;
}

const SearchBookPanel = ({ onStartReading }: ISearchBookPanelProps) => {
  const { register, handleSubmit } = useForm<{ searchQuery: string }>();
  const [bookResult, setBookResult] = useState<Book[]>([]);
  const [error, setError] = useState<string | false>(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const onSubmit = async (data: { searchQuery: string }) => {
    setBookResult([]);
    setError(false);
    setIsLoading(true);

    try {
      const books = await searchBooks(data.searchQuery);
      console.log("BOOKS:", books);
      setBookResult(books);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to get book data",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.SearchForm}>
        <InputField
          label="Search book"
          aria-details="Search book title"
          placeholder='Book title e.g "Harry Potter..."'
          type="text"
          {...register("searchQuery")}
        />
        <Button size="xsmall" label="search" type="submit" ariaLabel="search" />
      </form>
      {error && <p>An error occured while searching</p>}
      {isLoading && <p>Loading..</p>}

      <div className={styles.ResultList}>
        {bookResult.map((book) => (
          <button
            key={book.id}
            className={styles.ResultButton}
            onClick={() => setSelectedBook(book)}
          >
            <img src={book.imgUrl} alt={book.title} className={styles.Img} />
            <div className={styles.BookInfo}>
              <h2 className={styles.Title}>{book.title}</h2>
              <p>
                {book.author.length > 0
                  ? book.author.join(", ")
                  : "Unknown author"}{" "}
                {book.totalPages > 0 && `• ${book.totalPages} pages `}
              </p>
            </div>
            <span className={styles.Chevron}>❯</span>
          </button>
        ))}
      </div>

      {selectedBook && (
        <PreviewBook
          selectedBook={selectedBook}
          onStartReading={onStartReading}
        />
      )}
    </>
  );
};

export default SearchBookPanel;
