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
    <div className={styles.Preview}>
      {selectedBook.description && (
        <Card className={styles.Description}>{selectedBook.description}</Card>
      )}
      <div className={styles.Actions}>
        <Button label="Add TBR" buttonType="primary" />
        <Button
          label="Start reading"
          buttonType="success"
          onClick={() => onStartReading(selectedBook)}
        />
      </div>
    </div>
  );
};

export default PreviewBook;
