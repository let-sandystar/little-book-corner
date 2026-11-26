const BASE_URL = "https://www.googleapis.com/books/v1";
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;

export const searchBooks = async (searchQuery: string) => {
  const response = await fetch(
    `${BASE_URL}/volumes?q=${searchQuery}&key=${API_KEY}`,
  );

  return response.json();
};

export const showBook = async () => {
  const books = await searchBooks("Harry potter");
  console.log(books);
};
