import type { Meta, StoryObj } from "@storybook/react-vite";
import SelectField from "./SelectField";
import { GENRES } from "@/data/genres";

const meta: Meta<typeof SelectField> = {
  title: "elements/SelectField",
  component: SelectField,
};

export default meta;
type Story = StoryObj<typeof SelectField>;

export const Default: Story = {
  args: {
    label: "Genre",
    id: "genre",
    options: GENRES,
    placeholder: "Choose a genre",
  },
};

export const Error: Story = {
  args: {
    label: "Genre",
    id: "genre",
    options: GENRES,
    placeholder: "Choose a genre",
    error: "Choose a genre",
  },
};
