import { Book } from "@/types/Book.types";
import styles from "./PreviewBook.module.css";
import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";

interface IPreviewBookProps {
  selectedBook: Book;
  onStartReading: (book: Book) => void;
}

const PreviewBook = ({ selectedBook, onStartReading }: IPreviewBookProps) => {
  return (
    <div>
      <img src={selectedBook.imgUrl} alt={`${selectedBook.title}-cover`} />
      <div className={styles.BookInfo}>
        <h2>{selectedBook.title}</h2>
        <p>
          {selectedBook.author.length > 0
            ? selectedBook.author.join(", ")
            : "Unknown author"}{" "}
          {selectedBook.totalPages > 0 && `• ${selectedBook.totalPages} pages `}
        </p>
        <Card>{selectedBook.description}</Card>
        <hr />
        <p>Interesting?</p>
        <div>
          <Button label="Add TBR" buttonType="primary" />
          <Button
            label="Start reading"
            buttonType="success"
            onClick={() => onStartReading(selectedBook)}
          />
        </div>
      </div>
    </div>
  );
};

export default PreviewBook;
