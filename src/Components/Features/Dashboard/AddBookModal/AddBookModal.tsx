import Modal from "@/Components/Blocks/Modal/Modal";
import BookFormModal from "@/Components/Features/Dashboard/BookFormModal/BookFormModal";
import { BookFormMode } from "@/Components/Features/Dashboard/BookFormModal/BookFormFields";
import SearchBookPanel from "@/Components/Features/Dashboard/SearchBookPanel/SearchBookPanel";
import { Book, ReadingBook, TBRBook } from "@/types/Book.types";
import { useState } from "react";
import styles from "./AddBookModal.module.css";

type AddBookTab = "manual" | "search";

interface IAddBookModalProps {
  show: boolean;
  onClose: () => void;
  mode: BookFormMode;
  onSave: (book: ReadingBook) => void;
  onStartReading: (book: Book) => void;
  onAddTBR: (book: TBRBook) => void;
}

const AddBookModal = ({
  show,
  onClose,
  mode,
  onSave,
  onStartReading,
  onAddTBR,
}: IAddBookModalProps) => {
  const [activeTab, setActiveTab] = useState<AddBookTab>("manual");
  const title =
    mode === "tbr" ? "Add a book to your TBR shelf" : "Add your current book";

  return (
    <Modal show={show} closeCallback={onClose} title={title}>
      <div className={styles.Tabs} role="tablist" aria-label="Add a book">
        <button
          id="manual-book-tab"
          className={`${styles.Tab} ${activeTab === "manual" ? styles.ActiveTab : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "manual"}
          aria-controls="manual-book-panel"
          onClick={() => setActiveTab("manual")}
        >
          Manual entry
        </button>
        <button
          id="search-book-tab"
          className={`${styles.Tab} ${activeTab === "search" ? styles.ActiveTab : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "search"}
          aria-controls="search-book-panel"
          onClick={() => setActiveTab("search")}
        >
          Search books
        </button>
      </div>

      <div
        id="manual-book-panel"
        role="tabpanel"
        aria-labelledby="manual-book-tab"
        hidden={activeTab !== "manual"}
      >
        <BookFormModal
          show={show && activeTab === "manual"}
          onClose={onClose}
          onSave={onSave}
          mode={mode}
          embedded
        />
      </div>
      <div
        id="search-book-panel"
        role="tabpanel"
        aria-labelledby="search-book-tab"
        hidden={activeTab !== "search"}
      >
        <SearchBookPanel onAddTBR={onAddTBR} onStartReading={onStartReading} />
      </div>
    </Modal>
  );
};

export default AddBookModal;
