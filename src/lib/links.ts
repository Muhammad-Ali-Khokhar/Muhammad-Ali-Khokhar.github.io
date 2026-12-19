import { CASE_STUDIES, type CaseStudy } from "@/content/site";

/** A WhatsApp chat link, optionally with a first message typed in. */
export function whatsappUrl(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  if (!digits) throw new Error("A WhatsApp number needs digits");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** A mailto link with an optional subject. */
export function mailtoUrl(email: string, subject?: string): string {
  return `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

/** Prefix a public/ file with the base path (plain <a> links don't get it from next/link). */
export function withBase(path: string, base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""): string {
  const clean = base.replace(/\/+$/, "");
  return `${clean}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The case study page for a slug. */
export function caseStudyHref(slug: string): string {
  return `/work/${slug}/`;
}

/** The case study with this slug, or undefined. */
export function findCaseStudy(slug: string, list: CaseStudy[] = CASE_STUDIES): CaseStudy | undefined {
  return list.find((study) => study.slug === slug);
}

/** The case studies to suggest after this one: the others, in order, starting after it. */
export function nextCaseStudies(slug: string, count = 2, list: CaseStudy[] = CASE_STUDIES): CaseStudy[] {
  const at = list.findIndex((study) => study.slug === slug);
  const rest = [...list.slice(at + 1), ...list.slice(0, Math.max(at, 0))];
  return rest.filter((study) => study.slug !== slug).slice(0, count);
}
