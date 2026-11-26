"use client";

import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { searchBooks } from "@/lib/GoogleAPI";
import { Book } from "@/types/Book.types";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SearchBookPanel = () => {
  const { register, handleSubmit } = useForm<{ searchQuery: string }>();
  const [bookResult, setBookResult] = useState<Book[]>([]);
  const [error, setError] = useState<string | false>(false);
  const [isLoading, setIsLoading] = useState(false);
  console.log("result", bookResult);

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
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Search book"
          aria-details="Search book title"
          placeholder='Book title e.g "Harry Potter..."'
          type="text"
          {...register("searchQuery")}
        />
        <Button label="search" type="submit" />
      </form>
      {error && <p>An error occured while searching</p>}
      {isLoading && <p>Loading..</p>}

      {bookResult.map((book) => (
        <div key={book.id}>{book.title}</div>
      ))}
    </>
  );
};

export default SearchBookPanel;
