import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "elements/inputField",
  component: InputField,
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Label",
    placeholder: "Placeholder",
    id: "text",
    name: "text",
  },
};

export const Disabled: Story = {
  args: {
    label: "Label",
    placeholder: "Placeholder",
    id: "text",
    disabled: false,
  },
};

export const Error: Story = {
  args: {
    label: "Label",
    placeholder: "Placeholder",
    id: "text",
    error: "server error",
  },
};
