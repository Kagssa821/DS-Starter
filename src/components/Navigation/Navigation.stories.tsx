import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";
import { imageUrl } from "@/assets/images";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Top navigation bar with logo, search pill, and user controls. Also available as an expanded search bar variant.",
      },
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MainNavigation: Story = {
  args: {
    type: "Main Navigation",
    logo: <img src={imageUrl("icon-logo")} alt="Airbnb" width={102} height={32} />,
    onSearchClick: fn(),
    onGlobeClick: fn(),
    onMenuClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: "Full header bar (1440×81) with logo, search pill (Anywhere / Any week / Add guests), Become a Host link, globe button, and menu button.",
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByLabelText("Choose language"));
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByLabelText("Menu"));
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
  },
};

export const ExpandedStaysNavigation: Story = {
  args: {
    type: "Expanded Stays Navigation",
    onSearchClick: fn(),
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story: "Expanded search bar (743×63) with Where / Check-in / Check-out / Who fields and a round search button.",
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-iconbutton");
    await userEvent.click(button);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};
