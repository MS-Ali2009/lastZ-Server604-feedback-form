import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SoundProvider, useSound } from "./SoundContext";
import React from "react";

const mockPlay = vi.fn().mockResolvedValue(undefined);
let lastAudioInstance = null;
let originalAudio;

beforeEach(() => {
  mockPlay.mockClear();
  lastAudioInstance = null;
  originalAudio = window.Audio;

  window.Audio = vi.fn().mockImplementation(function (src) {
    const instance = { src, volume: 1, play: mockPlay };
    lastAudioInstance = instance;
    return instance;
  });
});

afterEach(() => {
  window.Audio = originalAudio;
});

function TestConsumer() {
  const { isMuted, toggleMute, playSound } = useSound();
  return (
    <div>
      <span data-testid="muted">{isMuted ? "true" : "false"}</span>
      <button onClick={toggleMute}>Toggle Mute</button>
      <button onClick={() => playSound("click")}>Play Click</button>
      <button onClick={() => playSound("hover")}>Play Hover</button>
      <button onClick={() => playSound("unknown")}>Play Unknown</button>
    </div>
  );
}

describe("SoundContext", () => {
  it("provides initial unmuted state", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    expect(screen.getByTestId("muted")).toHaveTextContent("false");
  });

  it("toggles mute state", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    fireEvent.click(screen.getByText("Toggle Mute"));
    expect(screen.getByTestId("muted")).toHaveTextContent("true");

    fireEvent.click(screen.getByText("Toggle Mute"));
    expect(screen.getByTestId("muted")).toHaveTextContent("false");
  });

  it("plays sound when not muted", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    fireEvent.click(screen.getByText("Play Click"));

    expect(window.Audio).toHaveBeenCalledWith("/sounds/click.wav");
    expect(lastAudioInstance.volume).toBe(0.18);
    expect(mockPlay).toHaveBeenCalled();
  });

  it("does not play sound when muted", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    fireEvent.click(screen.getByText("Toggle Mute"));
    fireEvent.click(screen.getByText("Play Click"));

    expect(window.Audio).not.toHaveBeenCalled();
    expect(mockPlay).not.toHaveBeenCalled();
  });

  it("does not play sound for unknown sound name", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    fireEvent.click(screen.getByText("Play Unknown"));

    expect(window.Audio).not.toHaveBeenCalled();
  });

  it("plays hover sound with correct path", () => {
    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    fireEvent.click(screen.getByText("Play Hover"));

    expect(window.Audio).toHaveBeenCalledWith("/sounds/hover.wav");
    expect(mockPlay).toHaveBeenCalled();
  });

  it("handles Audio constructor errors gracefully", () => {
    window.Audio = vi.fn().mockImplementation(function () {
      throw new Error("Audio not supported");
    });

    render(
      <SoundProvider>
        <TestConsumer />
      </SoundProvider>,
    );

    expect(() => {
      fireEvent.click(screen.getByText("Play Click"));
    }).not.toThrow();
  });
});
