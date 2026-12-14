import { Book } from "@/types/Book.types";
import { mapGoogleBook } from "./mapGoogleBook";

const BASE_URL = "https://www.googleapis.com/books/v1";
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;

export const searchBooks = async (searchQuery: string): Promise<Book[]> => {
  // encodeURIComponent keeps characters like & and # from breaking the URL
  const query = encodeURIComponent(searchQuery.trim());
  const response = await fetch(`${BASE_URL}/volumes?q=${query}&key=${API_KEY}`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data = await response.json();
  return (data.items ?? []).map(mapGoogleBook);
};
