"use client";

import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import styles from "./SearchBookPanel.module.css";
import { searchBooks } from "@/lib/GoogleAPI";
import { Book, TBRBook } from "@/types/Book.types";
import { useState } from "react";
import { useForm } from "react-hook-form";
import PreviewBook from "../PreviewBook/PreviewBook";

interface ISearchBookPanelProps {
  onStartReading: (book: Book) => void;
  onAddTBR: (book: TBRBook) => void;
}

const SearchBookPanel = ({
  onStartReading,
  onAddTBR,
}: ISearchBookPanelProps) => {
  const { register, handleSubmit } = useForm<{ searchQuery: string }>();
  const [bookResult, setBookResult] = useState<Book[]>([]);
  const [error, setError] = useState<string | false>(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const onSubmit = async (data: { searchQuery: string }) => {
    if (!data.searchQuery?.trim()) {
      return;
    }

    setBookResult([]);
    setHasSearched(false);
    setError(false);
    setIsLoading(true);

    try {
      const books = await searchBooks(data.searchQuery);
      setBookResult(books);
      setHasSearched(true);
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
      {hasSearched && !isLoading && bookResult.length === 0 && (
        <p>No books found. Try another title or add the book manually.</p>
      )}

      <div className={styles.ResultList}>
        {bookResult.map((book) => {
          const isExpanded = selectedBook?.id === book.id;
          const previewId = `book-preview-${book.id}`;

          return (
            <div className={styles.ResultItem} key={book.id}>
              <button
                type="button"
                className={styles.ResultButton}
                aria-expanded={isExpanded}
                aria-controls={isExpanded ? previewId : undefined}
                onClick={() => setSelectedBook(isExpanded ? null : book)}
              >
                {book.imgUrl ? (
                  <img
                    src={book.imgUrl}
                    alt={`cover of ${book.title}`}
                    className={styles.Img}
                    loading="lazy"
                  />
                ) : (
                  <span
                    className={styles.NoCover}
                    aria-label="missing book cover"
                  >
                    No cover
                  </span>
                )}
                <span className={styles.BookInfo}>
                  <span className={styles.Title}>{book.title}</span>
                  <span className={styles.Metadata}>
                    {book.author.length > 0
                      ? book.author.join(", ")
                      : "Unknown author"}
                    {book.totalPages > 0 && ` · ${book.totalPages} pages`}
                  </span>
                </span>
                <span
                  className={`${styles.Chevron} ${isExpanded ? styles.ChevronExpanded : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isExpanded && (
                <div id={previewId} className={styles.PreviewPanel}>
                  <PreviewBook
                    selectedBook={book}
                    onStartReading={onStartReading}
                    onAddToTBR={(book) =>
                      onAddTBR({
                        ...book,
                        addedAt: new Date().toLocaleDateString("sv-SE"),
                      })
                    }
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SearchBookPanel;
