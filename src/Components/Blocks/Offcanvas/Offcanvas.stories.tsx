import type { Meta, StoryObj } from "@storybook/react-vite";
import Offcanvas from "./Offcanvas";
import Button from "@/Components/Elements/Button/Button";
import { useState } from "react";

const meta: Meta<typeof Offcanvas> = {
  title: "Blocks/Offcanvas",
  component: Offcanvas,
};

export default meta;

type Story = StoryObj<typeof Offcanvas>;

export const Default: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <>
        <Button label="Open panel" onClick={() => setShow(true)} />
        <Offcanvas
          show={show}
          title="Furniture shop"
          closeCallback={() => setShow(false)}
        >
          <p>Panel content goes here.</p>
        </Offcanvas>
      </>
    );
  },
};
