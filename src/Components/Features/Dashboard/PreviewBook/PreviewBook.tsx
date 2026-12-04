import { Book } from "@/types/Book.types";
import styles from "./PreviewBook.module.css";
import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";

interface IPreviewBookProps {
  selectedBook: Book;
  onStartReading: (book: Book) => void;
  onAddToTBR: (book: Book) => void;
}

const PreviewBook = ({
  selectedBook,
  onStartReading,
  onAddToTBR,
}: IPreviewBookProps) => {
  return (
    <div className={styles.Preview}>
      {selectedBook.description && (
        <Card className={styles.Description}>{selectedBook.description}</Card>
      )}
      <div className={styles.Actions}>
        <Button
          label="Add TBR"
          buttonType="primary"
          onClick={() => onAddToTBR(selectedBook)}
        />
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
