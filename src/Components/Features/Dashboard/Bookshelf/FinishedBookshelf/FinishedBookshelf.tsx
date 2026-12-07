import { FinishedBook } from "@/types/Book.types";
import FinishedBookCard from "./FinishedBookCard/FinishedBookCard";

interface IFinishedBookshelfProps {
  FinishedBooks: FinishedBook[];
}

const FinishedBookshelf = ({ FinishedBooks }: IFinishedBookshelfProps) => {
  return (
    <section>
      {FinishedBooks.map((book) => (
        <FinishedBookCard key={book.id} Book={book} />
      ))}
    </section>
  );
};

export default FinishedBookshelf;
