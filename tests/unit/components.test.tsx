import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { describe, expect, it } from "vitest";

import { CountUp } from "@/components/count-up";
import { Contact, Demos, Work } from "@/components/home-sections";
import { ThemeToggle } from "@/components/theme-toggle";
import { CASE_STUDIES, CONTACT } from "@/content/site";

describe("contact section", () => {
  it("offers WhatsApp with a first message, email with a subject, LinkedIn and GitHub", () => {
    render(<Contact />);
    const whatsapp = screen.getByRole("link", { name: `WhatsApp ${CONTACT.phoneDisplay}` });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/923217989537\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: CONTACT.email })).toHaveAttribute(
      "href",
      `mailto:${CONTACT.email}?subject=Project%20enquiry`,
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", CONTACT.linkedin);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", CONTACT.github);
  });

  it("offers the CV as a PDF download", () => {
    render(<Contact />);
    const cv = screen.getByRole("link", { name: /Download CV/ });
    expect(cv).toHaveAttribute("href", CONTACT.cv);
    expect(cv).toHaveAttribute("download");
  });
});

describe("work and demos", () => {
  it("links every client case study, and keeps Sourcely for the demos", () => {
    render(<Work />);
    const links = screen.getAllByRole("link");
    const clientWork = CASE_STUDIES.filter((s) => s.slug !== "sourcely");
    // next/link drops the trailing slash outside a build with `trailingSlash` (the real pages keep it)
    expect(links.map((a) => a.getAttribute("href")?.replace(/\/$/, ""))).toEqual(
      clientWork.map((s) => `/work/${s.slug}`),
    );
    expect(screen.queryByText(/Sourcely/)).toBeNull();
  });

  it("groups the work into generative AI and deep learning / computer vision", () => {
    render(<Work />);
    expect(screen.getByRole("heading", { name: "Generative AI in production" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Deep learning and computer vision" })).toBeInTheDocument();
    for (const group of ["genai", "ml"] as const) {
      expect(CASE_STUDIES.filter((s) => s.group === group && s.slug !== "sourcely")).toHaveLength(3);
    }
  });

  it("marks unfinished projects as coming soon, with no dead buttons", () => {
    render(<Demos />);
    const corpus = screen.getByRole("heading", { name: "Corpus AI" }).closest("div.card") as HTMLElement;
    expect(within(corpus).getByText("Coming soon")).toBeInTheDocument();
    expect(within(corpus).queryByRole("link")).toBeNull();
    const sourcely = screen.getByRole("heading", { name: "Sourcely" }).closest("div.card") as HTMLElement;
    expect(within(sourcely).getByRole("link", { name: /How it's built/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/work\/sourcely\/?$/),
    );
  });
});

describe("count-up", () => {
  it("gives screen readers the final number", () => {
    render(<CountUp value={2.5} decimals={1} suffix="+ yrs" />);
    expect(screen.getByText("2.5+ yrs", { selector: ".sr-only" })).toBeInTheDocument();
  });
});

describe("theme toggle", () => {
  it("switches the page between light and dark", async () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <ThemeToggle />
      </ThemeProvider>,
    );
    const button = screen.getByRole("button", { name: "Switch between light and dark" });
    await userEvent.click(button);
    expect(document.documentElement).toHaveClass("dark");
    await userEvent.click(button);
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
