import { Book } from "@/types/Book.types";

interface IGoogleBook {
  id: string;

  volumeInfo: {
    title?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
    categories?: string[];
    description?: string;

    imageLinks?: {
      thumbnail?: string;
    };
  };
}

export const mapGoogleBook = (googleBook: IGoogleBook): Book => {
  const volumeInfo = googleBook.volumeInfo;

  return {
    id: googleBook.id,
    title: volumeInfo.title ?? "Unknown title",
    author: volumeInfo.authors ?? [],
    publisher: volumeInfo.publisher,
    releaseDate: volumeInfo.publishedDate,
    totalPages: volumeInfo.pageCount ?? 0,
    imgUrl: volumeInfo.imageLinks?.thumbnail,
    genres: volumeInfo.categories ?? [],
    description: volumeInfo.description,
  };
};
