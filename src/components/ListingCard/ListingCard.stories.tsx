import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ListingCard } from "./ListingCard";

const meta = {
  title: "Components/ListingCard",
  component: ListingCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "A card showing a stay listing with image, location, dates, price and rating." } },
  },
  args: {
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: "4.91",
    favorite: false,
    image: (
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundColor: "#ddd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#717171",
          fontSize: "14px",
        }}
      >
        Stay photo
      </div>
    ),
    onFavorite: fn(),
  },
} satisfies Meta<typeof ListingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { favorite: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export const Favorited: Story = {
  args: { favorite: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};
