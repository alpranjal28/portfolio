import { act, fireEvent, render, screen } from "@testing-library/react";
import { SEASON_STORAGE_KEY, seasonOf, setSeasonalEffect } from "../src/components/season";
import { SeasonalParticles, SeasonalToggle } from "../src/components/seasonalParticles";

const canvas = () => document.querySelector('[data-test="seasonal-particles"]');
const setup = () =>
  render(
    <>
      <SeasonalParticles />
      <SeasonalToggle className="relative" />
    </>
  );

describe("Seasonal particles", () => {
  beforeEach(() => {
    // jsdom has no canvas drawing; the component skips painting without it.
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    act(() => setSeasonalEffect(true));
  });
  afterEach(() => {
    jest.restoreAllMocks();
    delete window.matchMedia;
  });

  it("maps every month to its northern season", () => {
    const seasons = Array.from({ length: 12 }, (_, m) => seasonOf(new Date(2026, m, 15)));
    expect(seasons).toEqual([
      "winter", "winter",
      "spring", "spring", "spring",
      "summer", "summer", "summer",
      "autumn", "autumn", "autumn",
      "winter",
    ]);
  });

  it("is decorative: hidden from assistive tech and never catches clicks", () => {
    setup();
    expect(canvas()).toHaveAttribute("aria-hidden", "true");
    expect(canvas()).toHaveClass("pointer-events-none");
  });

  it("can be switched off and on, and remembers the choice", () => {
    setup();
    const toggle = screen.getByRole("button", { name: "Seasonal background effect" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(toggle);
    expect(canvas()).toBeNull();
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(localStorage.getItem(SEASON_STORAGE_KEY)).toBe("off");

    fireEvent.click(toggle);
    expect(canvas()).toBeInTheDocument();
    expect(localStorage.getItem(SEASON_STORAGE_KEY)).toBe("on");
  });

  it("shows nothing under reduced motion", () => {
    window.matchMedia = () => ({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    });
    setup();
    expect(canvas()).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
