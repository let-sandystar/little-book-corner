import { TBRBook } from "@/types/Book.types";
import TBRCard from "./TBRCard/TBRCard";
import styles from "./ToBeReadShelf.module.css";
import AddTBRBook from "./AddTBRBook/AddTBRBook";

interface IToBeReadShelfProps {
  TBRBooks: TBRBook[];
  onStartReading: (book: TBRBook) => void;
  onAddBook: () => void;
}

const ToBeReadShelf = ({
  TBRBooks,
  onStartReading,
  onAddBook,
}: IToBeReadShelfProps) => {
  return (
    <section className={styles.Shelf}>
      {TBRBooks.map((book) => (
        <TBRCard
          key={book.id}
          Book={book}
          onStartReading={() => onStartReading(book)}
        />
      ))}
      <AddTBRBook onClick={onAddBook} />
    </section>
  );
};

export default ToBeReadShelf;
