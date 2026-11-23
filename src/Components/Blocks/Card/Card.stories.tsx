import type { Meta, StoryObj } from "@storybook/react-vite";
import Card from "./Card";
import Button from "@/Components/Elements/Button/Button";

const meta: Meta<typeof Card> = {
  title: "Blocks/Card",
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Empty: Story = {
  render: () => (
    <Card>
      <p>Card content</p>
    </Card>
  ),
};

export const BookCard: Story = {
  render: () => (
    <Card>
      <h3>The Hobbit</h3>
      <p>J.R.R Tolkien</p>
    </Card>
  ),
};

export const ShopCard: Story = {
  render: () => (
    <Card>
      <div
        style={{
          width: "100px",
          height: "100px",
          background: "#d9d9d9",
          marginBottom: "1rem",
        }}
      />

      <h3>Cozy Lamp</h3>
      <p>50 points</p>

      <Button label="Buy" buttonType="primary" />
    </Card>
  ),
};
