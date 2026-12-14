import type { Meta, StoryObj } from "@storybook/react-vite";
import Pill from "./Pill";

const meta: Meta<typeof Pill> = {
  title: "Elements/Pill",
  component: Pill,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {},
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {};
