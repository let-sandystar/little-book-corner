import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import { CurrentBookForm, ReadingBook } from "@/types/Book.types";
import { fileToBase64 } from "@/utils/fileToBase64";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import BookFormFields, { BookFormMode } from "./BookFormFields";
import { formValuesToBook, getFormValues } from "./bookForm.utils";
import styles from "./BookFormModal.module.css";

interface IBookFormModalProps {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
  onDelete?: () => void;
  embedded?: boolean;
  mode?: BookFormMode;
  defaultBook?: ReadingBook;
}

const BookFormModal = ({
  show,
  onClose,
  onSave,
  defaultBook,
  onDelete,
  embedded = false,
  mode = "current",
}: IBookFormModalProps) => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CurrentBookForm>({
    defaultValues: defaultBook ? getFormValues(defaultBook) : undefined,
  });

  useEffect(() => {
    if (show) {
      reset(defaultBook ? getFormValues(defaultBook) : undefined);
    }
  }, [defaultBook, reset, show]);

  const onSubmit = async (data: CurrentBookForm) => {
    let imageUrl = defaultBook?.imgUrl;

    if (data.image instanceof FileList && data.image.length > 0) {
      imageUrl = await fileToBase64(data.image[0]);
    }

    onSave(formValuesToBook(data, imageUrl, defaultBook));
    reset();
    onClose();
  };

  const modalTitle =
    mode === "tbr"
      ? "Add a book to your TBR shelf"
      : defaultBook
        ? "Edit book"
        : "Add your current book";
  const saveButtonTitle = defaultBook ? "Save" : "Add";

  const fields = (
    <BookFormFields
      register={register}
      errors={errors}
      mode={mode}
      totalPages={watch("pages")}
      startedAt={watch("startedAt")}
      currentImgUrl={defaultBook?.imgUrl}
    />
  );

  const actions = (
    <>
      <Button buttonType="danger" label="Cancel" onClick={onClose} />
      {defaultBook && onDelete && (
        <Button
          buttonType="secondary"
          label="Delete book"
          onClick={() => {
            onDelete();
            reset();
          }}
        />
      )}
      <Button
        type="submit"
        label={saveButtonTitle}
        buttonType="success"
        onClick={handleSubmit(onSubmit)}
      />
    </>
  );

  if (embedded) {
    return (
      <>
        {fields}
        <div className={styles.EmbeddedActions}>{actions}</div>
      </>
    );
  }

  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title={modalTitle}
      footerArea={actions}
    >
      {fields}
    </Modal>
  );
};

export default BookFormModal;
