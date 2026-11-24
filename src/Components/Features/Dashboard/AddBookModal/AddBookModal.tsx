import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";

interface IAddBookModal {
  show: boolean;
  onClose: () => void;
}

const AddBookModal = ({ show, onClose }: IAddBookModal) => {
  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title="Add your current book"
      children={
        <>
          <InputField label="Title" /> <InputField label="Author" />
          <InputField label="Pages" />
        </>
      }
      footerArea={
        <>
          <Button buttonType="danger" label="Cancel" onClick={onClose} />{" "}
          <Button type="submit" label="Add" buttonType="success" />
        </>
      }
    />
  );
};

export default AddBookModal;
