import styles from "./AddTBRBook.module.css";

const AddTBRBook = () => {
  return (
    <>
      <button className={styles.Button}>
        <div className={styles.Icon}>+</div>

        <h3>Add a new book</h3>

        <p>Fill your TBR shelf</p>
      </button>
    </>
  );
};

export default AddTBRBook;
