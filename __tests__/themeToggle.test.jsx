import { act, fireEvent, render, screen } from "@testing-library/react";
import { ThemeToggle } from "../src/components/themeToggle";
import { THEME_SCRIPT } from "../src/components/themeScript";

const html = document.documentElement;

describe("ThemeToggle", () => {
  beforeEach(() => {
    html.classList.remove("dark");
    localStorage.clear();
  });

  it("defaults to light", () => {
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
    expect(html).not.toHaveClass("dark");
  });

  it("switches to dark and back, remembering the choice", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Dark theme" });

    // act + a flush: the pressed state follows <html>'s class via a MutationObserver.
    await act(async () => fireEvent.click(button));
    expect(html).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(button).toHaveAttribute("aria-pressed", "true");

    await act(async () => fireEvent.click(button));
    expect(html).not.toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("light");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("restores a saved dark theme before paint", () => {
    localStorage.setItem("theme", "dark");
    new Function(THEME_SCRIPT)();
    expect(html).toHaveClass("dark");
  });

  it("ignores anything other than a saved dark theme", () => {
    localStorage.setItem("theme", "light");
    new Function(THEME_SCRIPT)();
    expect(html).not.toHaveClass("dark");
  });
});
