import { FinishedBook } from "@/types/Book.types";
import FinishedBookCard from "./FinishedBookCard/FinishedBookCard";
import styles from "./FinishedBookshelf.module.css";

interface IFinishedBookshelfProps {
  FinishedBooks: FinishedBook[];
}

const FinishedBookshelf = ({ FinishedBooks }: IFinishedBookshelfProps) => {
  return (
    <section className={styles.Shelf}>
      {FinishedBooks.map((book) => (
        <FinishedBookCard key={book.id} Book={book} />
      ))}
    </section>
  );
};

export default FinishedBookshelf;
