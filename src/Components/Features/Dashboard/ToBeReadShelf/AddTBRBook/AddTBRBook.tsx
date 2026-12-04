import styles from "./AddTBRBook.module.css";

interface IAddTBRBookProps {
  onClick: () => void;
}

const AddTBRBook = ({ onClick }: IAddTBRBookProps) => {
  return (
    <button className={styles.Button} type="button" onClick={onClick}>
      <div className={styles.Icon}>+</div>

      <h3>Add a new book</h3>

      <p>Fill your TBR shelf</p>
    </button>
  );
};

export default AddTBRBook;
