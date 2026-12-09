import { screen, render } from "@testing-library/react";
import AboutPage from "../src/app/about/page";

// mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props) => (
    <img {...props} priority={props.priority ? "true" : undefined} />
  ),
}));

// Mock the components
jest.mock("@/components/brain", () => ({
  __esModule: true,
  default: () => <div>Brain Component</div>,
}));

jest.mock("@/components/coffee", () => ({
  Coffee: () => <div>Coffee Component</div>,
}));

jest.mock("@/components/coffeeCode", () => ({
  CoffeeCode: () => <div>CoffeeCode Component</div>,
}));

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
    svg: ({ children, ...props }) => <svg {...props}>{children}</svg>,
  },
  useInView: () => true,
  useScroll: () => ({ scrollYProgress: { current: 0 } }),
}));

describe("AboutPage", () => {
  it("renders the aboutpage correctly", () => {
    render(<AboutPage />);

    // renders heading
    expect(screen.getByText("ABOUT ME")).toBeInTheDocument();
    expect(screen.getByText("SKILLS")).toBeInTheDocument();
    expect(screen.getByText("EXPERIENCE")).toBeInTheDocument();

    // Check for biography content
    expect(
      screen.getByText(/QA Lead and frontend developer at Zendr/i)
    ).toBeInTheDocument();

    // Check for quote
    expect(
      screen.getByText(/"To lose patience is to lose the battle." - MK Gandhi/i)
    ).toBeInTheDocument();

    // Check for experience items
    expect(screen.getByText("QA Lead & Frontend Developer")).toBeInTheDocument();
    expect(screen.getByText("Full-stack Developer")).toBeInTheDocument();
    expect(screen.getByText("M.Sc. Plant Biotechnology")).toBeInTheDocument();

    // Skill groups use friendly labels and the core stack is highlighted
    expect(screen.getByText("Core stack")).toBeInTheDocument();
    expect(screen.getByText("DevOps")).toBeInTheDocument();
    expect(screen.getByText("Libraries & UI")).toBeInTheDocument();

    // Experience highlights and closing call to action
    expect(screen.getByText(/Lead QA: test strategy/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /see the projects/i })).toHaveAttribute("href", "/portfolio");
    expect(screen.getByText("LIKE WHAT YOU SEE?")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "contact me" })).toHaveAttribute("href", "/contact");

    // Check for CoffeeCode component
    expect(screen.getByText("CoffeeCode Component")).toBeInTheDocument();
  });
});
