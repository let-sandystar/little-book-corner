export const bookExists = (id: string, books: { id: string }[]) =>
  books.some((book) => book.id === id);
