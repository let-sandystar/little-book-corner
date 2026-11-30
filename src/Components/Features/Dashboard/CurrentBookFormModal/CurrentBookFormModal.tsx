import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { CurrentBookForm, ReadingBook } from "@/types/Book.types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface ICurrentBookFormModal {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
  onDelete?: () => void;

  defaultBook?: ReadingBook;
}

const getFormValues = (book: ReadingBook): CurrentBookForm => ({
  title: book.title,
  author: book.author.join(", "),
  pages: book.totalPages,
  genre: book.genres.join(", "),
  startedAt: book.startedAt,
  currentPage: book.currentPage,
});

const CurrentBookFormModal = ({
  show,
  onClose,
  onSave,
  defaultBook,
  onDelete,
}: ICurrentBookFormModal) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CurrentBookForm>({
    defaultValues: defaultBook ? getFormValues(defaultBook) : undefined,
  });

  useEffect(() => {
    if (show) {
      if (defaultBook) {
        reset(getFormValues(defaultBook));
      } else {
        reset();
      }
    }
  }, [defaultBook, reset, show]);

  const onSubmit = (data: CurrentBookForm) => {
    const newBook: ReadingBook = {
      id: defaultBook?.id ?? crypto.randomUUID(),
      title: data.title,
      author: data.author.split(",").map((author) => author.trim()),
      totalPages: data.pages,
      genres: data.genre
        ? data.genre.split(",").map((genre) => genre.trim())
        : [],
      currentPage: data.currentPage || 0,
      startedAt: data.startedAt || new Date().toLocaleDateString("sv-SE"),
    };

    onSave(newBook);
    console.log(data);
    reset();
    onClose();
  };

  const modalTitle = defaultBook ? "Edit book" : "Add your current book";
  const saveButtonTitle = defaultBook ? "Save" : "Add";

  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title={modalTitle}
      footerArea={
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
      }
    >
      <InputField
        error={errors.title?.message}
        type="text"
        label="Title"
        {...register("title", { required: "Title is required" })}
      />
      <InputField
        error={errors.author?.message}
        type="text"
        label="Author"
        {...register("author", {
          required: "At least one author is required",
        })}
      />
      <InputField
        error={errors.pages?.message}
        type="number"
        label="Pages"
        {...register("pages", {
          required: "Total pages are required",
          min: { value: 10, message: "Needs to be at least 10 pages" },
          valueAsNumber: true,
        })}
      />
      <InputField type="text" label="Genre" {...register("genre")} />
      <InputField
        type="date"
        label="Started at"
        {...register("startedAt")}
      />
      <InputField
        type="number"
        label="Current page"
        {...register("currentPage")}
      />
      <InputField
        type="file"
        label="Image"
        accept="image/*"
        {...register("image")}
      />
    </Modal>
  );
};

export default CurrentBookFormModal;
