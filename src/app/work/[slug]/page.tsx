import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { IconTile } from "@/components/icons";
import { SpotlightCard } from "@/components/spotlight-card";
import { ButtonLink, Tag } from "@/components/ui";
import { CASE_STUDIES, CONTACT, DEMOS, caseStudyOgImage } from "@/content/site";
import { cn } from "@/lib/cn";
import { caseStudyHref, findCaseStudy, nextCaseStudies, whatsappUrl } from "@/lib/links";

type Params = { params: Promise<{ slug: string }> };

/** Every case study is a static page; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: study.outcome,
    description: study.lead,
    alternates: { canonical: caseStudyHref(study.slug) },
    openGraph: {
      type: "article",
      title: study.outcome,
      description: study.lead,
      images: [caseStudyOgImage(study.slug, study.outcome)],
    },
    twitter: { card: "summary_large_image", images: [caseStudyOgImage(study.slug, study.outcome).url] },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const study = findCaseStudy((await params).slug);
  if (!study) notFound();
  const demo = DEMOS.find((d) => d.caseStudy === study.slug);

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="field field-a -top-44 -left-52 size-[620px]" />
      <div aria-hidden="true" className="field field-b top-32 -right-40 size-[520px]" />

      <article className="wrap relative flex max-w-[900px] flex-col gap-12 pt-12 pb-20">
        <Link href="/#work" className="group self-start text-sm text-muted hover:text-text">
          ← All work
        </Link>

        <header className="rise flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <IconTile name={study.icon} />
            <p className="eyebrow">Case study · {study.status}</p>
          </div>
          <h1 className="text-[clamp(34px,4.6vw,50px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
            {study.outcome}
          </h1>
          <p className="text-[19px] leading-relaxed text-muted">{study.lead}</p>
          {demo?.demoUrl ? (
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={demo.demoUrl}>
                Open the live demo <span className="arrow">↗</span>
              </ButtonLink>
              {demo.codeUrl ? (
                <ButtonLink href={demo.codeUrl} variant="outline">
                  Code
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </header>

        {study.video ? (
          <figure className="rise flex flex-col gap-2.5 [animation-delay:.05s]">
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster={study.video.poster}
              aria-label={`Demo video: ${study.title}`}
              className="aspect-video w-full rounded-[18px] border border-border bg-surface shadow-soft"
            >
              <source src={study.video.src} type="video/webm" />
            </video>
            <figcaption className="text-sm text-muted">{study.video.caption}</figcaption>
          </figure>
        ) : null}

        <dl className="rise grid gap-3 [animation-delay:.1s] sm:grid-cols-2 lg:grid-cols-4">
          {study.facts.map((fact) => (
            <SpotlightCard key={fact.label} className="p-4">
              <dt className="text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </SpotlightCard>
          ))}
        </dl>

        <section
          aria-labelledby="plain"
          className="rounded-[18px] border border-border bg-accent-soft/40 p-6"
        >
          <h2 id="plain" className="mb-2 text-lg font-semibold">
            In plain words
          </h2>
          <p className="text-[17px] leading-[1.7]">{study.plain}</p>
        </section>

        <section aria-labelledby="problem">
          <h2 id="problem" className="mb-3 text-[26px] font-semibold tracking-[-0.02em]">
            The problem
          </h2>
          <p className="text-[17px] leading-[1.7] text-muted">{study.problem}</p>
        </section>

        <section aria-labelledby="built">
          <h2 id="built" className="mb-4 text-[26px] font-semibold tracking-[-0.02em]">
            What I built
          </h2>
          <ol
            aria-label="How it works"
            className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            style={{ "--flow-cycle": `${study.flow.length * 2}s` } as CSSProperties}
          >
            {study.flow.map((step, i) => (
              <li
                key={step.title}
                className={cn(
                  "flow-step flex gap-3 rounded-xl border border-border bg-surface p-4",
                  i === study.flowResult && "border-transparent bg-accent-soft",
                )}
                style={{ animationDelay: `${i * 2}s` }}
              >
                <span
                  aria-hidden="true"
                  className="flex size-7 flex-none items-center justify-center rounded-full border border-border bg-bg font-mono text-xs font-semibold text-accent"
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className={cn("text-[15px] font-semibold", i === study.flowResult && "text-accent")}>
                    {step.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-[1.7] text-muted marker:text-accent-bright">
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="results">
          <h2 id="results" className="mb-4 text-[26px] font-semibold tracking-[-0.02em]">
            Results
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {study.results.map((result) => (
              <SpotlightCard key={result.label} className="p-5">
                <div className="text-3xl font-semibold tracking-[-0.02em]">{result.value}</div>
                <div className="mt-1 text-sm text-muted">{result.label}</div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section aria-labelledby="stack">
          <h2 id="stack" className="mb-3 text-[26px] font-semibold tracking-[-0.02em]">
            Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tool) => (
              <Tag key={tool}>{tool}</Tag>
            ))}
          </div>
        </section>

        <SpotlightCard className="flex flex-wrap items-center justify-between gap-5 p-7">
          <div>
            <h2 className="text-[26px] font-semibold tracking-[-0.02em]">Want something like this?</h2>
            <p className="mt-1 text-[15px] text-muted">
              {demo?.demoUrl
                ? "Try the open demo, or tell me about your project."
                : "Tell me about your project."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href={whatsappUrl(CONTACT.whatsapp)} size="md">
              Message on WhatsApp
            </ButtonLink>
            {demo?.demoUrl ? (
              <ButtonLink href={demo.demoUrl} size="md" variant="outline">
                Open the demo
              </ButtonLink>
            ) : null}
          </div>
        </SpotlightCard>

        <nav aria-label="More case studies" className="grid gap-4 md:grid-cols-2">
          {nextCaseStudies(study.slug).map((next) => (
            <SpotlightCard
              key={next.slug}
              href={caseStudyHref(next.slug)}
              className="flex flex-col gap-2 p-5"
            >
              <span className="text-xs text-muted">Next case study</span>
              <span className="font-semibold">{next.title}</span>
              <span className="text-sm font-medium text-accent">
                Read it <span className="arrow">→</span>
              </span>
            </SpotlightCard>
          ))}
        </nav>
      </article>
    </div>
  );
}
