import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ReservationCard } from "./ReservationCard";

const meta = {
  title: "Components/ReservationCard",
  component: ReservationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "A booking card with date/guest pickers, Reserve button and price breakdown." } },
  },
  args: {
    oldPrice: "$500",
    price: "$440",
    rating: "4.99",
    reviewCount: "337",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    noticeText: "You won't be charged yet",
    totalLabel: "Total before taxes",
    totalValue: "$2,400",
    priceLines: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", highlight: true },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    onReserve: fn(),
  },
} satisfies Meta<typeof ReservationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onReserve).toHaveBeenCalledTimes(1);
  },
};
