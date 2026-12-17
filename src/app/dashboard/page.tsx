"use client";

import BookFormModal from "@/Components/Features/Dashboard/BookFormModal/BookFormModal";
import LogProgressModal from "@/Components/Features/Dashboard/LogProgressModal/LogProgressModal";
import CurrentReadingCard from "@/Components/Features/Dashboard/CurrentReading/CurrentReadingCard";
import ConfirmDeleteModal from "@/Components/Features/Dashboard/ConfirmDeleteModal/ConfirmDeleteModal";
import AddBookModal from "@/Components/Features/Dashboard/AddBookModal/AddBookModal";
import Bookshelf from "@/Components/Features/Dashboard/Bookshelf/Bookshelf";
import useDashboard from "@/hooks/useDashboard";
import Card from "@/Components/Blocks/Card/Card";
import RoomPreview from "@/Components/Features/Room/RoomPreview/RoomPreview";
import { useRouter } from "next/navigation";
import useWallet from "@/hooks/useWallet";
import useRoom from "@/hooks/useRoom";
import Currency from "@/Components/Elements/Currency/Currency";
import styles from "./page.module.css";

export default function Dashboard() {
  const {
    activeModal,
    addToTBR,
    bookToStartReading,
    closeModal,
    confirmRemoveTBR,
    deleteReadingBook,
    finishReading,
    readingBookReward,
    finishedBooks,
    openModal,
    readingBook,
    requestRemoveTBR,
    saveNewBook,
    saveStartedBook,
    startReadingFromBook,
    startReadingFromTBR,
    tbrBookToDelete,
    tbrBooks,
    setReadingBook,
  } = useDashboard();
  const router = useRouter();
  const { balance } = useWallet(finishedBooks);
  const { placedItems } = useRoom();

  return (
    <main className={styles.Page}>
      <header className={styles.Header}>
        <div>
          <p className={styles.Eyebrow}>Dashboard</p>
          <h1>Welcome, reader</h1>
        </div>
        <Card className={styles.Wallet}>
          <span className={styles.WalletLabel}>Your coins</span>
          <Currency amount={balance} size="large" />
        </Card>
      </header>

      <div className={styles.Grid}>
        <CurrentReadingCard
          readingBook={readingBook}
          onAddBook={() => openModal("addBook")}
          onLogProgress={() => openModal("logProgress")}
          onEdit={() => openModal("editBook")}
          onFinishedBook={finishReading}
          reward={readingBookReward}
        />

        <aside className={styles.Aside}>
          <RoomPreview
            placedItems={placedItems}
            onOpenRoom={() => router.push("/room")}
          />
        </aside>
      </div>

      <Bookshelf
        TBRBooks={tbrBooks}
        onStartReading={startReadingFromTBR}
        onAddBook={() => openModal("addTBR")}
        FinishedBooks={finishedBooks}
        onDelete={requestRemoveTBR}
      />

      <ConfirmDeleteModal
        object={tbrBookToDelete?.title ?? ""}
        show={activeModal === "deleteTBR"}
        onClose={closeModal}
        onConfirm={confirmRemoveTBR}
      />

      <BookFormModal
        show={activeModal === "startReading"}
        onClose={closeModal}
        onSave={saveStartedBook}
        mode="current"
        defaultBook={bookToStartReading ?? undefined}
      />

      <AddBookModal
        show={activeModal === "addBook" || activeModal === "addTBR"}
        mode={activeModal === "addTBR" ? "tbr" : "current"}
        onClose={closeModal}
        onSave={saveNewBook}
        onStartReading={startReadingFromBook}
        onAddTBR={(book) => {
          addToTBR(book);
          closeModal();
        }}
      />

      {readingBook && (
        <>
          <BookFormModal
            show={activeModal === "editBook"}
            onClose={closeModal}
            onSave={setReadingBook}
            mode="current"
            defaultBook={readingBook}
            onDelete={() => openModal("deleteBook")}
          />

          <LogProgressModal
            show={activeModal === "logProgress"}
            onClose={closeModal}
            onSave={setReadingBook}
            readingBook={readingBook}
          />

          <ConfirmDeleteModal
            object={readingBook?.title}
            show={activeModal === "deleteBook"}
            onClose={closeModal}
            onConfirm={deleteReadingBook}
          />
        </>
      )}
    </main>
  );
}
