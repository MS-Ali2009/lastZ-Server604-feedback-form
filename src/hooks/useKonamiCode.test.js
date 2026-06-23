import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useKonamiCode from "./useKonamiCode";

function fireKeyDown(key) {
  window.dispatchEvent(new KeyboardEvent("keydown", { key }));
}

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

describe("useKonamiCode", () => {
  it("calls callback when the full Konami Code is entered", () => {
    const callback = vi.fn();
    renderHook(() => useKonamiCode(callback));

    act(() => {
      KONAMI_SEQUENCE.forEach((key) => fireKeyDown(key));
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("does not call callback with partial sequence", () => {
    const callback = vi.fn();
    renderHook(() => useKonamiCode(callback));

    act(() => {
      fireKeyDown("ArrowUp");
      fireKeyDown("ArrowUp");
      fireKeyDown("ArrowDown");
    });

    expect(callback).not.toHaveBeenCalled();
  });

  it("does not call callback with wrong sequence", () => {
    const callback = vi.fn();
    renderHook(() => useKonamiCode(callback));

    act(() => {
      fireKeyDown("ArrowDown");
      fireKeyDown("ArrowDown");
      fireKeyDown("ArrowUp");
      fireKeyDown("ArrowUp");
      fireKeyDown("ArrowLeft");
      fireKeyDown("ArrowRight");
      fireKeyDown("ArrowLeft");
      fireKeyDown("ArrowRight");
      fireKeyDown("a");
      fireKeyDown("b");
    });

    expect(callback).not.toHaveBeenCalled();
  });

  it("returns the current input array", () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useKonamiCode(callback));

    act(() => {
      fireKeyDown("ArrowUp");
      fireKeyDown("ArrowDown");
    });

    expect(result.current).toEqual(["ArrowUp", "ArrowDown"]);
  });

  it("only keeps the last 10 keys in input buffer", () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useKonamiCode(callback));

    act(() => {
      for (let i = 0; i < 15; i++) {
        fireKeyDown("x");
      }
    });

    expect(result.current).toHaveLength(10);
  });

  it("detects code even after extra keys are pressed before it", () => {
    const callback = vi.fn();
    renderHook(() => useKonamiCode(callback));

    act(() => {
      fireKeyDown("z");
      fireKeyDown("z");
      fireKeyDown("z");
      KONAMI_SEQUENCE.forEach((key) => fireKeyDown(key));
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("uses latest callback reference", () => {
    const callback1 = vi.fn();
    const callback2 = vi.fn();

    const { rerender } = renderHook(({ cb }) => useKonamiCode(cb), {
      initialProps: { cb: callback1 },
    });

    rerender({ cb: callback2 });

    act(() => {
      KONAMI_SEQUENCE.forEach((key) => fireKeyDown(key));
    });

    expect(callback1).not.toHaveBeenCalled();
    expect(callback2).toHaveBeenCalledTimes(1);
  });
});
