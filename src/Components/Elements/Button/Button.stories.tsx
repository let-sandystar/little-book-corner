import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: "Add Book",
  },
};

export const Secondary: Story = {
  args: {
    label: "Save Draft",
    buttonType: "secondary",
  },
};

export const Large: Story = {
  args: {
    label: "Buy Furniture",
    size: "large",
  },
};
