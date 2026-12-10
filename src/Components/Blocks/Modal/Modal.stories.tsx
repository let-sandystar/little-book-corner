import type { Meta, StoryObj } from "@storybook/react-vite";
import Modal from "./Modal";
import Button from "@/Components/Elements/Button/Button";
import InputField from "@/Components/Elements/InputField/InputField";
import { useState } from "react";

const meta: Meta<typeof Modal> = {
  title: "Blocks/Modal",
  component: Modal,
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <Modal
        show={show}
        title="Add Book"
        subTitle="Add a book manually"
        closeCallback={() => setShow(false)}
        footerArea={
          <>
            <Button label="Add" buttonType="success" />
            <Button label="Cancel" buttonType="danger" />
          </>
        }
      >
        <InputField
          type="text"
          label="Book title"
          placeholder="The Hobbit"
          onChange={() => {}}
        />
      </Modal>
    );
  },
};
