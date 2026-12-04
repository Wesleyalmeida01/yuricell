import { act, renderHook } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useAutoAdvance } from "@/hooks/use-auto-advance";

vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal<typeof import("framer-motion")>();
  return { ...actual, useReducedMotion: vi.fn() };
});

const mockUseReducedMotion = vi.mocked(useReducedMotion);

beforeEach(() => {
  vi.useFakeTimers();
  mockUseReducedMotion.mockReturnValue(false);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("useAutoAdvance", () => {
  it("advances on its interval and wraps around", () => {
    const { result } = renderHook(() => useAutoAdvance(2));

    act(() => vi.advanceTimersByTime(4500));
    expect(result.current.index).toBe(1);

    act(() => vi.advanceTimersByTime(4500));
    expect(result.current.index).toBe(0);
  });

  it("pauses while the carousel is focused and resumes after focus leaves", () => {
    const { result } = renderHook(() => useAutoAdvance(2));

    act(() => result.current.bind.onFocus());
    act(() => vi.advanceTimersByTime(9000));
    expect(result.current.index).toBe(0);

    act(() => result.current.bind.onBlur());
    act(() => vi.advanceTimersByTime(4500));
    expect(result.current.index).toBe(1);
  });

  it("does not advance when reduced motion is enabled", () => {
    mockUseReducedMotion.mockReturnValue(true);
    const { result } = renderHook(() => useAutoAdvance(2));

    act(() => vi.advanceTimersByTime(9000));
    expect(result.current.index).toBe(0);
  });

  it("waits until enabled before advancing", () => {
    const { result, rerender } = renderHook(({ enabled }) => useAutoAdvance(2, enabled), {
      initialProps: { enabled: false },
    });

    act(() => vi.advanceTimersByTime(9000));
    expect(result.current.index).toBe(0);

    rerender({ enabled: true });
    act(() => vi.advanceTimersByTime(4500));
    expect(result.current.index).toBe(1);
  });
});
