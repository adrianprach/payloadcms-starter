import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import Icon from "../index";

// Mock lucide-react icons to simple SVGs for test environment
vi.mock("lucide-react", () => {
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

import { cleanup } from "@testing-library/react";

describe("Icon component", () => {
  beforeEach(() => {
    cleanup();
  });

  it("renders a supported icon", () => {
    const { getByTestId } = render(<Icon name="settings" />);
    expect(getByTestId("icon-settings")).toBeTruthy();
  });

  it("forwards props to the SVG element", () => {
    const { getByTestId } = render(
      <Icon name="home" className="custom-class" data-foo="bar" />
    );
    const svg = getByTestId("icon-home");
    expect(svg.className.baseVal || svg.className).toContain("custom-class");
    expect(svg.getAttribute("data-foo")).toBe("bar");
  });

  it("renders fallback for unsupported icon", () => {
    // @ts-expect-error: purposely passing unsupported name
    const { container, getByText } = render(<Icon name="notfound" />);
    // Ensure no SVGs rendered for unsupported icon
    expect(container.querySelector("svg")).toBeNull();
    expect(getByText("Not supported")).toBeTruthy();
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

    for (const name of iconNames) {
      const { getByTestId } = render(<Icon name={name as any} />);
      // alert is mapped to AlertCircle
      const testId =
        name === "alert" ? "icon-alertcircle" : `icon-${name.toLowerCase()}`;
      expect(getByTestId(testId)).toBeTruthy();
      cleanup();
    }
  });
});