import { TBRBook } from "@/types/Book.types";
import TBRCard from "./TBRCard/TBRCard";
import styles from "./ToBeReadShelf.module.css";

interface IToBeReadShelfProps {
  TBRBooks: TBRBook[];
}

const ToBeReadShelf = ({ TBRBooks }: IToBeReadShelfProps) => {
  return (
    <section className={styles.Shelf}>
      {TBRBooks.map((book) => (
        <TBRCard key={book.id} Book={book} />
      ))}
    </section>
  );
};

export default ToBeReadShelf;
