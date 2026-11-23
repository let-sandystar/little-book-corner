import Button from "@/Components/Elements/Button/Button";
import { IModalProps } from "./Modal.definition";
import styles from "./Modal.module.css";

const Modal = ({
  title,
  subTitle,
  show,
  closeModalOnBackgroundClick = true,
  closeCallback,
  children,
  footerArea,
}: IModalProps) => {
  if (!show) {
    return null;
  }

  return (
    <div
      className={styles.Backdrop}
      onClick={closeModalOnBackgroundClick ? closeCallback : undefined}
    >
      <div
        className={styles.Modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.Header}>
          <div>
            {title && <h2>{title}</h2>}
            {subTitle && <p>{subTitle}</p>}
          </div>
          <Button
            label="X"
            buttonType="danger"
            size="xsmall"
            onClick={closeCallback}
            ariaLabel="Close modal"
          />
        </div>

        <div className={styles.Body}>{children}</div>

        {footerArea && <footer className={styles.Footer}>{footerArea}</footer>}
      </div>
    </div>
  );
};

export default Modal;
