import { Book } from "@/types/Book.types";
import { mapGoogleCategory } from "@/data/genres";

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
    genres: [mapGoogleCategory(volumeInfo.categories)],
    description: volumeInfo.description,
  };
};
