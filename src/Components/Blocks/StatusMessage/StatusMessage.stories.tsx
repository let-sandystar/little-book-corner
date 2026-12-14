import type { Meta, StoryObj } from "@storybook/react-vite";
import StatusMessage from "./StatusMessage";
import { StatusMessageTheme } from "./StatusMessage.definition";

const meta: Meta<typeof StatusMessage> = {
  title: "Blocks/StatusMessage",
  component: StatusMessage,
  argTypes: {
    theme: { control: "select", options: Object.keys(StatusMessageTheme) },
  },
};

export default meta;
type Story = StoryObj<typeof StatusMessage>;

export const Default: Story = {
  args: {
    title: "Message title",
    text: "Contents",
    theme: "primary",
    buttonLabel: "Button label",
    buttonVisibile: true,
    onClick: () => {},
  },
};
