import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, useTheme, themes } from "./ThemeContext";
import React from "react";

function TestConsumer() {
  const { currentTheme, setCurrentTheme, themeData } = useTheme();
  return (
    <div>
      <span data-testid="current-theme">{currentTheme}</span>
      <span data-testid="primary-color">{themeData.primary}</span>
      <button onClick={() => setCurrentTheme("cyber")}>Set Cyber</button>
      <button onClick={() => setCurrentTheme("neon")}>Set Neon</button>
      <button onClick={() => setCurrentTheme("toxic")}>Set Toxic</button>
    </div>
  );
}

describe("ThemeContext", () => {
  it("provides default theme as inferno", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("current-theme")).toHaveTextContent("inferno");
    expect(screen.getByTestId("primary-color")).toHaveTextContent("#f43f5e");
  });

  it("allows changing theme to cyber", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Set Cyber"));

    expect(screen.getByTestId("current-theme")).toHaveTextContent("cyber");
    expect(screen.getByTestId("primary-color")).toHaveTextContent("#00e5ff");
  });

  it("allows changing theme to neon", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Set Neon"));

    expect(screen.getByTestId("current-theme")).toHaveTextContent("neon");
    expect(screen.getByTestId("primary-color")).toHaveTextContent("#7c3aed");
  });

  it("allows changing theme to toxic", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Set Toxic"));

    expect(screen.getByTestId("current-theme")).toHaveTextContent("toxic");
    expect(screen.getByTestId("primary-color")).toHaveTextContent("#afff00");
  });

  it("renders wrapper div with theme class", () => {
    const { container } = render(
      <ThemeProvider>
        <span>child</span>
      </ThemeProvider>,
    );

    const wrapper = container.querySelector(".theme-inferno");
    expect(wrapper).toBeInTheDocument();
  });

  it("exports themes object with all expected keys", () => {
    expect(Object.keys(themes)).toEqual(["inferno", "cyber", "neon", "toxic"]);
  });

  it("each theme has required properties", () => {
    const requiredProps = [
      "primary",
      "secondary",
      "accent",
      "glow",
      "text",
      "border",
      "bg",
      "gradient",
    ];

    Object.values(themes).forEach((theme) => {
      requiredProps.forEach((prop) => {
        expect(theme).toHaveProperty(prop);
        expect(theme[prop]).toBeTruthy();
      });
    });
  });
});
