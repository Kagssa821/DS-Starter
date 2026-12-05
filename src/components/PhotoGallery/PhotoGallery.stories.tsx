import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PhotoGallery } from "./PhotoGallery";

const meta = {
  title: "Components/PhotoGallery",
  component: PhotoGallery,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof PhotoGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

const fiveImages: string[] = [
  "https://picsum.photos/seed/pg1/640/567",
  "https://picsum.photos/seed/pg2/320/284",
  "https://picsum.photos/seed/pg3/320/284",
  "https://picsum.photos/seed/pg4/320/275",
  "https://picsum.photos/seed/pg5/320/275",
];

export const Default: Story = {
  args: {
    images: fiveImages,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-photo-gallery")).toBeInTheDocument();
  },
};

export const ThreeImages: Story = {
  args: {
    images: fiveImages.slice(0, 3),
  },
};

export const SingleImage: Story = {
  args: {
    images: fiveImages.slice(0, 1),
  },
};

export const Empty: Story = {
  args: {
    images: [],
  },
};
