import type { Meta, StoryObj } from "@storybook/react-vite";
import Currency from "./Currency";

const meta: Meta<typeof Currency> = {
  title: "Elements/Currency",
  component: Currency,
};

export default meta;

type Story = StoryObj<typeof Currency>;

export const Default: Story = {
  args: { amount: 120, size: "medium" },
};

export const Large: Story = {
  args: { amount: 120, size: "large" },
};
