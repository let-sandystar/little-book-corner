import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { AddBookForm } from "@/types/Book.types";
import { useForm } from "react-hook-form";

interface IAddBookModal {
  show: boolean;
  onClose: () => void;
}

const AddBookModal = ({ show, onClose }: IAddBookModal) => {
  const { register, handleSubmit } = useForm<AddBookForm>();

  const onSubmit = (data: AddBookForm) => {
    console.log(data);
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
