import type { Meta, StoryObj } from "@storybook/react-vite";
import Progressbar from "./Progressbar";

const meta: Meta<typeof Progressbar> = {
  title: "elements/Progressbar",
  component: Progressbar,
};

export default meta;
type Story = StoryObj<typeof Progressbar>;

export const Empty: Story = {
  args: {
    statusLabel: "Books read",
    statusText: "0/20",
    progress: 0,
  },
};

export const Halfway: Story = {
  args: {
    statusLabel: "Books read",
    statusText: "10/20",
    progress: 50,
    barFillType: "primary",
  },
};

export const AlmostDone: Story = {
  args: {
    statusLabel: "Books read",
    statusText: "19/20",
    progress: 90,
    barFillType: "secondary",
  },
};

export const Complete: Story = {
  args: {
    statusLabel: "Books read",
    statusText: "20/20",
    progress: 100,
    barFillType: "success",
  },
};
