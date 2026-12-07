import Card from "@/Components/Blocks/Card/Card";
import { FinishedBook } from "@/types/Book.types";

interface IFinishedBookCard {
  Book: FinishedBook;
}

const FinishedBookCard = ({ Book }: IFinishedBookCard) => {
  return (
    <Card>
      <div>
        {Book.imgUrl ? (
          <img
            src={Book.imgUrl}
            alt={`cover of ${Book.title}`}
            loading="lazy"
          />
        ) : (
          <span aria-label="missing Book cover">No cover</span>
        )}
        <div>
          <h3>{Book.title}</h3>
          <p>{Book.author}</p>
          <p>Finished: {Book.finishedAt}</p>
          <p>Points: {Book.points}</p>
        </div>
      </div>
    </Card>
  );
};

export default FinishedBookCard;
