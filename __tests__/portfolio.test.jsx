import { fireEvent, render, screen, within } from "@testing-library/react";
import PortfolioPage from "../src/app/portfolio/page";
import { earlierProjects, featuredProject, projects } from "../src/constants";

describe("PortfolioPage", () => {
  beforeEach(() => render(<PortfolioPage />));

  it("renders the heading", () => {
    expect(
      screen.getByRole("heading", { level: 1, name: "MY WORK" })
    ).toBeInTheDocument();
  });

  it("features Draw.app with its highlights", () => {
    const featured = document.querySelector('[data-test="featured-project"]');
    const card = within(featured);
    expect(card.getByRole("heading", { name: featuredProject.title })).toBeInTheDocument();
    featuredProject.highlights.forEach((h) =>
      expect(card.getByText(h)).toBeInTheDocument()
    );
  });

  it("previews Draw.app with a muted looping video and a pause button", () => {
    const featured = document.querySelector('[data-test="featured-project"]');
    const video = featured.querySelector("video");
    expect(video).toHaveAttribute("poster", featuredProject.video.poster);
    expect(video).toHaveAttribute("aria-label", featuredProject.video.label);
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect([...video.querySelectorAll("source")].map((s) => s.getAttribute("src"))).toEqual([
      featuredProject.video.webm,
      featuredProject.video.mp4,
    ]);
    expect(within(featured).getByRole("button", { name: "Play preview" })).toBeInTheDocument();
    // The still image sits underneath until the video plays.
    expect(featured.querySelector('[data-test="video-fallback"]')).toHaveAttribute(
      "src",
      featuredProject.video.poster
    );
  });

  it("keeps the still image when the video can't load", () => {
    const featured = document.querySelector('[data-test="featured-project"]');
    const sources = featured.querySelectorAll("video source");
    fireEvent.error(sources[sources.length - 1]);
    expect(featured.querySelector("video")).toBeNull();
    expect(within(featured).queryByRole("button", { name: /preview/ })).toBeNull();
    expect(within(featured).getByAltText(featuredProject.video.label)).toHaveAttribute(
      "src",
      featuredProject.video.poster
    );
  });

  it("shows every other project as a card", () => {
    const cards = document.querySelectorAll('[data-test="project-card"]');
    expect(cards).toHaveLength(projects.length);
    projects.forEach((project, i) => {
      const card = within(cards[i]);
      expect(card.getByRole("heading", { name: project.title })).toBeInTheDocument();
      expect(card.getByText(project.year)).toBeInTheDocument();
      project.tags.forEach((tag) => expect(card.getByText(tag)).toBeInTheDocument());
    });
  });

  it("labels the test suite's link as a test report", () => {
    const suite = projects.find((p) => p.liveLabel === "test report");
    const link = screen.getByRole("link", { name: `Test report: ${suite.title} (opens in a new tab)` });
    expect(link).toHaveTextContent("test report");
    expect(link).toHaveAttribute("href", suite.live);
  });

  it("lists earlier projects compactly, saying when a demo is gone", () => {
    const rows = document.querySelectorAll('[data-test="earlier-project"]');
    expect(rows).toHaveLength(earlierProjects.length);
    earlierProjects.forEach((project, i) => {
      const row = within(rows[i]);
      expect(row.getByRole("heading", { name: project.title })).toBeInTheDocument();
      expect(row.getByText(project.year)).toBeInTheDocument();
      if (project.live) {
        expect(row.getByRole("link", { name: /^Live site/ })).toHaveAttribute("href", project.live);
      } else {
        expect(row.getByText("no longer hosted")).toBeInTheDocument();
        expect(row.queryByRole("link", { name: /^Live site/ })).toBeNull();
      }
    });
  });

  it("opens live sites and source code safely in a new tab", () => {
    [featuredProject, ...projects].forEach((project) => {
      const label = project.liveLabel ?? "live site";
      const live = screen.getByRole("link", {
        name: `${label[0].toUpperCase()}${label.slice(1)}: ${project.title} (opens in a new tab)`,
      });
      expect(live).toHaveAttribute("href", project.live);
      expect(live).toHaveAttribute("target", "_blank");
      expect(live).toHaveAttribute("rel", "noopener noreferrer");

      const source = screen.getByRole("link", {
        name: `Source code: ${project.title} on GitHub (opens in a new tab)`,
      });
      expect(source).toHaveAttribute("href", project.source);
      expect(source).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("ends with a hire me link to the contact page", () => {
    expect(screen.getByText("HAVE A PROJECT IN MIND?")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "hire me" })).toHaveAttribute("href", "/contact");
  });
});
