import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { LogProgressForm, ReadingBook } from "@/types/Book.types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface ILogProgressModal {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
  readingBook: ReadingBook;
}

const LogProgressModal = ({
  show,
  onClose,
  onSave,
  readingBook,
}: ILogProgressModal) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LogProgressForm>({
    defaultValues: { currentPage: readingBook.currentPage },
  });

  useEffect(() => {
    if (show) {
      reset({ currentPage: readingBook.currentPage });
    }
  }, [show, readingBook.currentPage, reset]);

  const onSubmit = (data: LogProgressForm) => {
    const updatedBook: ReadingBook = {
      ...readingBook,
      currentPage: data.currentPage,
    };
    onSave(updatedBook);
    onClose();
  };

  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title="Log your reading progress"
      footerArea={
        <>
          <Button buttonType="danger" label="Cancel" onClick={onClose} />{" "}
          <Button
            type="submit"
            label="Add"
            buttonType="success"
            onClick={handleSubmit(onSubmit)}
          />
        </>
      }
    >
      <InputField
        error={errors.currentPage?.message}
        type="number"
        label="Current page"
        {...register("currentPage", {
          required: "Current page is required",
          min: {
            value: 0,
            message: "Cannot be below 0",
          },
          max: {
            value: readingBook.totalPages,
            message: `Cannot exceed book total page: ${readingBook.totalPages}`,
          },
          valueAsNumber: true,
        })}
      />
    </Modal>
  );
};

export default LogProgressModal;
