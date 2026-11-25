import Modal from "@/Components/Blocks/Modal/Modal";
import Button from "@/Components/Elements/Button/Button";

interface IConfirmDeleteModal {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
  object: string;
}

const ConfirmDeleteModal = ({
  show,
  onClose,
  onConfirm,
  object,
}: IConfirmDeleteModal) => {
  return (
    <Modal
      show={show}
      closeCallback={onClose}
      title={`Delete ${object}`}
      subTitle={`Are you sure you want to delete "${object}"?`}
      children={
        <Button buttonType="secondary" label="Delete" onClick={onConfirm} />
      }
    />
  );
};

export default ConfirmDeleteModal;
