import Card from "@/Components/Blocks/Card/Card";
import { TBRBook } from "@/types/Book.types";

interface IToBeReadShelfProps {
  TBRBooks: TBRBook[];
}

const ToBeReadShelf = ({ TBRBooks }: IToBeReadShelfProps) => {
  return (
    <Card>
      <ul>
        {TBRBooks.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </Card>
  );
};

export default ToBeReadShelf;
