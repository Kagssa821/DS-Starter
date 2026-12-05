import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { DestinationCard } from "./DestinationCard";

const meta = {
  title: "Components/DestinationCard",
  component: DestinationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "A card showing a destination with image, title and a link." } },
  },
} satisfies Meta<typeof DestinationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    destination: "Tokyo",
    title: "Energetic City",
    linkText: "Checks more",
    image: (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#ddd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#717171",
          fontSize: "14px",
        }}
      >
        Destination photo
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-destination-card")).toBeInTheDocument();
  },
};
