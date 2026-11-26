import { Book } from "@/types/Book.types";

export const mapGoogleBook = (googleBook: any): Book => {
  const volumeInfo = googleBook.volumeInfo;

  return {
    id: googleBook.id,
    title: volumeInfo.title ?? "Unknown title",
    author: volumeInfo.author ?? [],
    publisher: volumeInfo.publisher,
    releaseDate: volumeInfo.publishedDate,
    totalPages: volumeInfo.pageCount ?? 0,
    imgUrl: volumeInfo.imageLinks?.thumbnail,
    genres: volumeInfo.categories ?? [],
  };
};
