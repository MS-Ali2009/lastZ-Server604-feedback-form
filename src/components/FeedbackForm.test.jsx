import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FeedbackForm from "./FeedbackForm";
import { ThemeProvider } from "../context/ThemeContext";
import { SoundProvider } from "../context/SoundContext";
import React from "react";

vi.mock("axios", () => ({
  default: {
    post: vi.fn(),
  },
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }) => <div {...filterDomProps(props)}>{children}</div>,
    span: ({ children, ...props }) => <span {...filterDomProps(props)}>{children}</span>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}));

function filterDomProps(props) {
  const filtered = {};
  Object.entries(props).forEach(([key, value]) => {
    if (
      !key.startsWith("initial") &&
      !key.startsWith("animate") &&
      !key.startsWith("exit") &&
      !key.startsWith("transition") &&
      !key.startsWith("whileHover") &&
      !key.startsWith("whileTap") &&
      key !== "variants" &&
      key !== "layout"
    ) {
      filtered[key] = value;
    }
  });
  return filtered;
}

function renderForm() {
  return render(
    <SoundProvider>
      <ThemeProvider>
        <FeedbackForm />
      </ThemeProvider>
    </SoundProvider>,
  );
}

describe("FeedbackForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders form with required fields", () => {
    renderForm();

    expect(screen.getByText("Alliance Name")).toBeInTheDocument();
    expect(screen.getByText("In-Game Name")).toBeInTheDocument();
    expect(screen.getByText("Power Level")).toBeInTheDocument();
    expect(screen.getByText("Role in Alliance")).toBeInTheDocument();
  });

  it("renders all textarea fields", () => {
    renderForm();

    expect(
      screen.getByText("What problems did you face during Season 1?"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Which event or situation affected you the most?"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Do you think server communication was good or poor? Why?",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("What should Server 604 improve before Season 2?"),
    ).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    renderForm();

    expect(screen.getByText("Transmit Feedback")).toBeInTheDocument();
  });

  it("renders role select with all options", () => {
    renderForm();

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();

    const options = screen.getAllByRole("option");
    const optionValues = options.map((o) => o.value);
    expect(optionValues).toContain("R5");
    expect(optionValues).toContain("R4");
    expect(optionValues).toContain("R3");
    expect(optionValues).toContain("R2");
    expect(optionValues).toContain("R1");
  });

  it("shows error when submitting without required fields", async () => {
    renderForm();

    const submitButton = screen.getByText("Transmit Feedback");
    fireEvent.click(submitButton);

    await waitFor(() => {
      const errorMessages = screen.getAllByText("Required Field");
      expect(errorMessages.length).toBeGreaterThan(0);
    });
  });

  it("shows toast error when APPS_SCRIPT_URL is not set", async () => {
    const user = userEvent.setup();
    const toast = await import("react-hot-toast");

    renderForm();

    const allianceInput = screen.getByPlaceholderText(
      "Enter Alliance [e.g. LZT]",
    );
    const ignInput = screen.getByPlaceholderText("Enter your Game Name");
    const roleSelect = screen.getByRole("combobox");

    await user.type(allianceInput, "LZT");
    await user.type(ignInput, "TestPlayer");
    await user.selectOptions(roleSelect, "R4");

    const textareas = screen.getAllByRole("textbox");
    for (const textarea of textareas) {
      if (textarea.tagName === "TEXTAREA" && textarea.value === "") {
        await user.type(textarea, "Test response");
      }
    }

    const submitButton = screen.getByText("Transmit Feedback");
    await user.click(submitButton);

    await waitFor(() => {
      expect(toast.default.error).toHaveBeenCalledWith(
        "Set VITE_APPS_SCRIPT_URL in .env before submitting.",
      );
    });
  });

  it("renders secure transmission indicator", () => {
    renderForm();

    expect(
      screen.getByText("Secure Encrypted Transmission"),
    ).toBeInTheDocument();
  });

  it("renders the form header", () => {
    renderForm();

    expect(screen.getByText("Server 604 Feedback")).toBeInTheDocument();
  });

  it("has correct placeholder texts", () => {
    renderForm();

    expect(
      screen.getByPlaceholderText("Enter Alliance [e.g. LZT]"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter your Game Name"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Current Power (Optional)"),
    ).toBeInTheDocument();
  });
});
