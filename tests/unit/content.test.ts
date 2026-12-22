import { describe, expect, it } from "vitest";

import { CASE_STUDIES, CONTACT, DEMOS, NAV, STATS, caseStudyOgImage } from "@/content/site";

describe("site content", () => {
  it("gives every case study a unique, URL-safe slug", () => {
    const slugs = CASE_STUDIES.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("keeps every case study complete", () => {
    for (const study of CASE_STUDIES) {
      expect(study.facts).toHaveLength(4);
      expect(study.results).toHaveLength(3);
      expect(study.built.length).toBeGreaterThanOrEqual(3);
      expect(study.plain.length).toBeGreaterThan(80);
      expect(study.flow.length).toBeGreaterThanOrEqual(5);
      for (const step of study.flow) expect(step.title && step.text).toBeTruthy();
      expect(new Set(study.flow.map((step) => step.title)).size).toBe(study.flow.length);
      expect(study.flowResult).toBeGreaterThanOrEqual(0);
      expect(study.flowResult).toBeLessThan(study.flow.length);
      expect(study.stack.length).toBeGreaterThan(0);
    }
  });

  it("links each demo's case study to one that exists", () => {
    const slugs = new Set(CASE_STUDIES.map((s) => s.slug));
    for (const demo of DEMOS) if (demo.caseStudy) expect(slugs.has(demo.caseStudy)).toBe(true);
  });

  it("has working contact details", () => {
    expect(CONTACT.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    expect(CONTACT.whatsapp).toMatch(/^\d{10,15}$/);
    expect(CONTACT.linkedin).toMatch(/^https:\/\//);
    expect(CONTACT.github).toMatch(/^https:\/\//);
  });

  it("points the menu at sections of the home page", () => {
    for (const item of NAV) expect(item.href).toMatch(/^\/#[a-z]+$/);
  });

  it("only counts up numbers", () => {
    for (const stat of STATS) if ("value" in stat) expect(Number.isFinite(stat.value)).toBe(true);
  });

  it("gives each case study its own share image", () => {
    const urls = CASE_STUDIES.map((s) => caseStudyOgImage(s.slug, s.outcome).url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) expect(url).toMatch(/\/og\/[a-z0-9-]+\.png$/);
  });
});
