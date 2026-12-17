import { useState } from "react";
import styles from "./Bookshelf.module.css";
import ToBeReadShelf from "./ToBeReadShelf/ToBeReadShelf";
import { FinishedBook, TBRBook } from "@/types/Book.types";
import FinishedBookshelf from "./FinishedBookshelf/FinishedBookshelf";
import Card from "@/Components/Blocks/Card/Card";

type ShelfTab = "tbr" | "finished";

interface IBookshelfProps {
  TBRBooks: TBRBook[];
  onStartReading: (book: TBRBook) => void;
  onAddBook: () => void;
  FinishedBooks: FinishedBook[];
  onDelete?: (book: TBRBook) => void;
}

const Bookshelf = ({
  TBRBooks,
  onStartReading,
  onAddBook,
  FinishedBooks,
  onDelete,
}: IBookshelfProps) => {
  const [activeShelf, setActiveShelf] = useState<ShelfTab>("tbr");

  return (
    <Card className={styles.Shelf}>
      <h2 className={styles.Heading}>Your bookshelf</h2>
      <div className={styles.Tabs} role="tablist" aria-label="Book shelves">
        <button
          className={`${styles.Tab} ${
            activeShelf === "tbr" ? styles.ActiveTab : ""
          }`}
          type="button"
          role="tab"
          aria-selected={activeShelf === "tbr"}
          onClick={() => setActiveShelf("tbr")}
        >
          To read · {TBRBooks.length}
        </button>

        <button
          className={`${styles.Tab} ${
            activeShelf === "finished" ? styles.ActiveTab : ""
          }`}
          type="button"
          role="tab"
          aria-selected={activeShelf === "finished"}
          onClick={() => setActiveShelf("finished")}
        >
          Finished · {FinishedBooks.length}
        </button>
      </div>

      {activeShelf === "tbr" ? (
        <ToBeReadShelf
          TBRBooks={TBRBooks}
          onStartReading={onStartReading}
          onAddBook={onAddBook}
          onDelete={onDelete}
        />
      ) : (
        <FinishedBookshelf FinishedBooks={FinishedBooks} />
      )}
    </Card>
  );
};

export default Bookshelf;
