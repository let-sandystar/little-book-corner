import Modal from "@/Components/Blocks/Modal/Modal";
import CurrentBookFormModal from "@/Components/Features/Dashboard/CurrentBookFormModal/CurrentBookFormModal";
import SearchBookPanel from "@/Components/Features/Dashboard/SearchBookPanel/SearchBookPanel";
import { Book, ReadingBook, TBRBook } from "@/types/Book.types";
import { useState } from "react";
import styles from "./AddCurrentBookModal.module.css";

type AddBookTab = "manual" | "search";

interface IAddCurrentBookModalProps {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
  onStartReading: (book: Book) => void;
  onAddTBR: (book: TBRBook) => void;
}

const AddCurrentBookModal = ({
  show,
  onClose,
  onSave,
  onStartReading,
  onAddTBR,
}: IAddCurrentBookModalProps) => {
  const [activeTab, setActiveTab] = useState<AddBookTab>("manual");

  return (
    <Modal show={show} closeCallback={onClose} title="Add your current book">
      <div className={styles.Tabs} role="tablist" aria-label="Add current book">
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
        <CurrentBookFormModal
          show={show && activeTab === "manual"}
          onClose={onClose}
          onSave={onSave}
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

export default AddCurrentBookModal;
