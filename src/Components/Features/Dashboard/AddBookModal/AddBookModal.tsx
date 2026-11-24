import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { AddBookForm, ReadingBook } from "@/types/Book.types";
import { useForm } from "react-hook-form";

interface IAddBookModal {
  show: boolean;
  onClose: () => void;
  onSave: (book: ReadingBook) => void;
}

const AddBookModal = ({ show, onClose, onSave }: IAddBookModal) => {
  const { register, handleSubmit, reset } = useForm<AddBookForm>();

  const onSubmit = (data: AddBookForm) => {
    const newBook: ReadingBook = {
      id: Date.now(),
      title: data.title,
      author: [data.author],
      totalPages: data.pages,
      genres: [`${data.genre}`],
      currentPage: data.currentPage || 0,
      startedAt: data.startedAt || new Date().toLocaleDateString("sv-SE"),
    };

    onSave(newBook);
    console.log(data);
    reset();
    onClose();
  };

  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title="Add your current book"
      children={
        <>
          <InputField
            type="text"
            label="Title"
            {...register("title", { required: "Title is required" })}
          />
          <InputField
            type="text"
            label="Author"
            {...register("author", {
              required: "At least one author is required",
            })}
          />
          <InputField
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
        </>
      }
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
    />
  );
};

export default AddBookModal;
