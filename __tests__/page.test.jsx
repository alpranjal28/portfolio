import { render, screen } from "@testing-library/react";
import Homepage from "../src/app/page";
import { coreSkills, featuredProject } from "../src/constants";

// mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }) => <img {...props} />,
}));

describe("Homepage", () => {
  beforeEach(() => render(<Homepage />));

  it("leads with the headline and current role", () => {
    // Text content, not the accessible name: jsdom inserts a space before the
    // "." after the underlined span, which real browsers don't.
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "I build web apps, then try hard to break them."
    );
    expect(
      screen.getByText("QA Lead & Frontend Developer at Zendr Business")
    ).toBeInTheDocument();
    expect(screen.getByText(/Hi, I'm Pranjal/)).toBeInTheDocument();
  });

  it("lists the core stack", () => {
    const list = screen.getByRole("list", { name: "Core stack" });
    coreSkills.forEach((skill) =>
      expect(list).toHaveTextContent(skill)
    );
  });

  it("links to the other pages", () => {
    expect(screen.getByRole("link", { name: "view my work" })).toHaveAttribute("href", "/portfolio");
    expect(screen.getByRole("link", { name: "about me" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "contact me" })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "résumé" })).toHaveAttribute("href", "/pranjal-lakra-resume.pdf");
  });

  it("teases the latest project", () => {
    const teaser = document.querySelector('[data-test="latest-work"]');
    expect(teaser).toHaveAttribute("href", "/portfolio");
    expect(teaser).toHaveTextContent(featuredProject.title);
  });

  it("describes the portrait", () => {
    expect(
      screen.getByAltText("Illustrated portrait of Pranjal")
    ).toHaveAttribute("src", "/hero.webp");
  });
});
