import React from "react";
import { render } from "@testing-library/react";
import Icon from "../index";

// Mock lucide-react icons to simple SVGs for test environment
jest.mock("lucide-react", () => {
  const icons = [
    "Settings",
    "Home",
    "User",
    "Search",
    "Bell",
    "Mail",
    "Calendar",
    "Check",
    "X",
    "Plus",
    "Minus",
    "Edit",
    "Trash",
    "Info",
    "AlertCircle",
    "Lock",
    "Unlock",
    "Eye",
    "EyeOff",
    "Star",
    "Heart",
  ];
  const mockIcons: Record<string, React.FC<any>> = {};
  icons.forEach((icon) => {
    mockIcons[icon] = (props: any) => (
      <svg data-testid={`icon-${icon.toLowerCase()}`} {...props} />
    );
  });
  return mockIcons;
});

describe("Icon component", () => {
  it("renders a supported icon", () => {
    const { getByTestId } = render(<Icon name="settings" />);
    expect(getByTestId("icon-settings")).toBeInTheDocument();
  });

  it("forwards props to the SVG element", () => {
    const { getByTestId } = render(
      <Icon name="home" className="custom-class" data-foo="bar" />
    );
    const svg = getByTestId("icon-home");
    expect(svg).toHaveClass("custom-class");
    expect(svg).toHaveAttribute("data-foo", "bar");
  });

  it("renders fallback for unsupported icon", () => {
    // @ts-expect-error: purposely passing unsupported name
    const { queryByTestId, getByText } = render(<Icon name="notfound" />);
    expect(queryByTestId(/icon-/)).toBeNull();
    expect(getByText("Not supported")).toBeInTheDocument();
  });

  it("renders all supported icons", () => {
    const iconNames = [
      "settings",
      "home",
      "user",
      "search",
      "bell",
      "mail",
      "calendar",
      "check",
      "x",
      "plus",
      "minus",
      "edit",
      "trash",
      "info",
      "alert",
      "lock",
      "unlock",
      "eye",
      "eyeOff",
      "star",
      "heart",
    ] as const;

    iconNames.forEach((name) => {
      const { getByTestId, unmount } = render(<Icon name={name} />);
      // alert is mapped to AlertCircle
      const testId =
        name === "alert" ? "icon-alertcircle" : `icon-${name.toLowerCase()}`;
      expect(getByTestId(testId)).toBeInTheDocument();
      unmount();
    });
  });
});