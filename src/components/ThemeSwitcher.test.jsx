import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ThemeSwitcher from "./ThemeSwitcher";
import React from "react";

describe("ThemeSwitcher", () => {
  it("renders all theme options", () => {
    render(<ThemeSwitcher theme="purple" onChange={() => {}} />);

    expect(screen.getByText("Neon Purple")).toBeInTheDocument();
    expect(screen.getByText("Cyber Blue")).toBeInTheDocument();
    expect(screen.getByText("Dark Red")).toBeInTheDocument();
    expect(screen.getByText("Midnight Black")).toBeInTheDocument();
  });

  it("calls onChange with correct theme id when clicked", () => {
    const onChange = vi.fn();
    render(<ThemeSwitcher theme="purple" onChange={onChange} />);

    fireEvent.click(screen.getByText("Cyber Blue"));
    expect(onChange).toHaveBeenCalledWith("blue");

    fireEvent.click(screen.getByText("Dark Red"));
    expect(onChange).toHaveBeenCalledWith("red");

    fireEvent.click(screen.getByText("Midnight Black"));
    expect(onChange).toHaveBeenCalledWith("black");
  });

  it("highlights the currently active theme", () => {
    render(<ThemeSwitcher theme="blue" onChange={() => {}} />);

    const blueButton = screen.getByText("Cyber Blue").closest("button");
    expect(blueButton.className).toContain("border-cyan-400/40");
    expect(blueButton.className).toContain("bg-cyan-400/10");
  });

  it("does not highlight non-active themes", () => {
    render(<ThemeSwitcher theme="purple" onChange={() => {}} />);

    const blueButton = screen.getByText("Cyber Blue").closest("button");
    expect(blueButton.className).not.toContain("border-cyan-400/40");
    expect(blueButton.className).toContain("border-white/10");
  });

  it("renders subtitle text for each option", () => {
    render(<ThemeSwitcher theme="purple" onChange={() => {}} />);

    const subtitles = screen.getAllByText("Switch style preset");
    expect(subtitles).toHaveLength(4);
  });

  it("all buttons have type button to prevent form submission", () => {
    render(<ThemeSwitcher theme="purple" onChange={() => {}} />);

    const buttons = screen.getAllByRole("button");
    buttons.forEach((button) => {
      expect(button).toHaveAttribute("type", "button");
    });
  });
});
