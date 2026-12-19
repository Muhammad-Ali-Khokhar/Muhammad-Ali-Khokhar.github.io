import { describe, expect, it } from "vitest";

import { CASE_STUDIES } from "@/content/site";
import { caseStudyHref, findCaseStudy, mailtoUrl, nextCaseStudies, whatsappUrl, withBase } from "@/lib/links";

describe("contact links", () => {
  it("builds a WhatsApp link from any phone format", () => {
    expect(whatsappUrl("+92 321 7989537")).toBe("https://wa.me/923217989537");
    expect(whatsappUrl("00923217989537".replace(/^00/, ""))).toBe("https://wa.me/923217989537");
  });

  it("adds a first message, encoded", () => {
    expect(whatsappUrl("923217989537", "Hi Ali & team")).toBe(
      "https://wa.me/923217989537?text=Hi%20Ali%20%26%20team",
    );
  });

  it("refuses a number with no digits", () => {
    expect(() => whatsappUrl("call me")).toThrow();
  });

  it("builds a mailto link with an encoded subject", () => {
    expect(mailtoUrl("a@b.co")).toBe("mailto:a@b.co");
    expect(mailtoUrl("a@b.co", "Project: invoices")).toBe("mailto:a@b.co?subject=Project%3A%20invoices");
  });
});

describe("paths", () => {
  it("prefixes public files with the base path", () => {
    expect(withBase("/cv.pdf", "")).toBe("/cv.pdf");
    expect(withBase("/cv.pdf", "/portfolio-site")).toBe("/portfolio-site/cv.pdf");
    expect(withBase("cv.pdf", "/portfolio-site/")).toBe("/portfolio-site/cv.pdf");
  });

  it("links case studies with a trailing slash, as the static export writes them", () => {
    expect(caseStudyHref("sourcely")).toBe("/work/sourcely/");
  });
});

describe("case study lookup", () => {
  it("finds a study by slug and nothing for an unknown one", () => {
    expect(findCaseStudy("sourcely")?.title).toMatch(/Sourcely/);
    expect(findCaseStudy("nope")).toBeUndefined();
  });

  it("suggests the following studies, wrapping round, never the current one", () => {
    const slugs = CASE_STUDIES.map((s) => s.slug);
    const last = slugs[slugs.length - 1];
    const next = nextCaseStudies(last).map((s) => s.slug);
    expect(next).toEqual(slugs.slice(0, 2));
    expect(next).not.toContain(last);
    expect(nextCaseStudies(slugs[0]).map((s) => s.slug)).toEqual(slugs.slice(1, 3));
  });
});
