import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Components/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A pill-shaped search bar with Where, Check-in & out, and How many guest fields plus a search button. Display-only.",
      },
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-search-bar")).toBeInTheDocument();
  },
};
