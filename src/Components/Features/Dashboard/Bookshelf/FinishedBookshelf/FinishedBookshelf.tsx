import { FinishedBook } from "@/types/Book.types";
import FinishedBookCard from "./FinishedBookCard/FinishedBookCard";
import styles from "./FinishedBookshelf.module.css";

interface IFinishedBookshelfProps {
  FinishedBooks: FinishedBook[];
}

const FinishedBookshelf = ({ FinishedBooks }: IFinishedBookshelfProps) => {
  if (FinishedBooks.length === 0) {
    return (
      <section className={styles.Shelf}>
        <p>
          No finished books yet. Read something and unlock items in the shop!
        </p>
      </section>
    );
  }
  return (
    <section className={styles.Shelf}>
      {FinishedBooks.map((book) => (
        <FinishedBookCard key={book.id} Book={book} />
      ))}
    </section>
  );
};

export default FinishedBookshelf;
