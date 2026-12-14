import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import SelectField from "@/Components/Elements/SelectField/SelectField";
import { GENRES, getBookGenre } from "@/data/genres";
import { CurrentBookForm, ReadingBook } from "@/types/Book.types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import styles from "./BookFormModal.module.css";

type BookFormMode = "current" | "tbr";

interface IBookFormModalProps {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
  onDelete?: () => void;
  embedded?: boolean;
  mode?: BookFormMode;
  defaultBook?: ReadingBook;
}

const getFormValues = (book: ReadingBook): CurrentBookForm => ({
  title: book.title,
  author: book.author.join(", "),
  pages: book.totalPages,
  genre: getBookGenre(book.genres),
  startedAt: book.startedAt,
  targetDate: book.targetDate,
  currentPage: book.currentPage,
  image: book.imgUrl,
});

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

  const fileToBase64 = (file: File) =>
    new Promise<string>((resolve) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result as string);

      reader.readAsDataURL(file);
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

  const onSubmit = async (data: CurrentBookForm) => {
    let imageUrl = defaultBook?.imgUrl;

    if (data.image instanceof FileList && data.image.length > 0) {
      imageUrl = await fileToBase64(data.image[0]);
    }

    const newBook: ReadingBook = {
      id: defaultBook?.id ?? crypto.randomUUID(),
      title: data.title,
      author: data.author.split(",").map((author) => author.trim()),
      imgUrl: imageUrl,
      totalPages: data.pages,
      genres: data.genre ? [data.genre] : [],
      currentPage: data.currentPage || 0,
      startedAt: data.startedAt || new Date().toLocaleDateString("sv-SE"),
      targetDate: data.targetDate || undefined,
    };

    onSave(newBook);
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

  const totalPages = watch("pages");
  const startedAt = watch("startedAt");

  const formFields = (
    <>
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
      <SelectField
        id="genre"
        label="Genre"
        options={GENRES}
        placeholder="Choose a genre"
        error={errors.genre?.message}
        {...register("genre", { required: "Choose a genre" })}
      />
      {mode === "current" && (
        <>
          <InputField
            type="date"
            label="Started at"
            {...register("startedAt")}
          />
          <InputField
            id="targetDate"
            error={errors.targetDate?.message}
            type="date"
            label="Target date (optional)"
            {...register("targetDate", {
              validate: (value) =>
                !value ||
                !startedAt ||
                value >= startedAt ||
                "Target date can't be before the start date",
            })}
          />
          <InputField
            error={errors.currentPage?.message}
            type="number"
            label="Current page"
            {...register("currentPage", {
              min: {
                value: 0,
                message: "Cannot be below 0",
              },

              validate: (value) =>
                !value ||
                !totalPages ||
                value <= totalPages ||
                `Cannot exceed total pages (${totalPages})`,
            })}
          />
        </>
      )}
      {defaultBook?.imgUrl && (
        <img src={defaultBook.imgUrl} alt="Current cover" width={100} />
      )}
      <InputField
        type="file"
        label="Image"
        accept="image/*"
        {...register("image")}
      />
    </>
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
        {formFields}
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
      {formFields}
    </Modal>
  );
};

export default BookFormModal;
