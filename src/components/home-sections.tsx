import { BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import profilePhoto from "@/assets/profile.webp";
import { CountUp } from "@/components/count-up";
import { IconTile } from "@/components/icons";
import { SourcelyPreview } from "@/components/sourcely-preview";
import { SpotlightCard } from "@/components/spotlight-card";
import { ButtonLink, SectionHeading, Tag } from "@/components/ui";
import {
  ABOUT,
  CASE_STUDIES,
  CONTACT,
  DEMOS,
  type Demo,
  PROCESS,
  PROFILE,
  SERVICES,
  STATS,
  TOOLS,
} from "@/content/site";
import { cn } from "@/lib/cn";
import { caseStudyHref, mailtoUrl, whatsappUrl, withBase } from "@/lib/links";

export function Stats() {
  return (
    <section aria-label="At a glance" className="wrap">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <SpotlightCard key={stat.label} className="p-5">
            <div className="flex items-center gap-2.5 text-4xl font-semibold tracking-[-0.03em]">
              {"value" in stat ? (
                <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              ) : (
                stat.text
              )}
              {"live" in stat && stat.live ? <span className="live-dot size-2.5" aria-hidden="true" /> : null}
            </div>
            <p className="mt-1 text-sm text-muted">{stat.label}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

const WORK_GROUPS = [
  {
    group: "genai",
    title: "Generative AI in production",
    text: "Document AI, RAG and agents, running for clients today.",
  },
  {
    group: "ml",
    title: "Deep learning and computer vision",
    text: "Detection and classification models, from data to real-time inference.",
  },
] as const;

export function Work() {
  // Sourcely is shown with the demos, not here.
  const work = CASE_STUDIES.filter((study) => study.slug !== "sourcely");
  return (
    <div className="band mt-16 py-12">
      <div aria-hidden="true" className="field field-b top-[10%] -right-32 size-[520px] opacity-60" />
      <section id="work" className="wrap">
        <SectionHeading
          eyebrow="Selected work"
          title="Problems I've solved"
          intro="Client names stay private. What I built, and what changed for them, is below."
        />
        <div className="flex flex-col gap-12">
          {WORK_GROUPS.map(({ group, title, text }) => (
            <div key={group}>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-3">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                {work
                  .filter((study) => study.group === group)
                  .map((study) => (
                    <SpotlightCard
                      key={study.slug}
                      href={caseStudyHref(study.slug)}
                      className="flex flex-col gap-3 p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <IconTile name={study.icon} />
                        <Tag accent>{study.status}</Tag>
                      </div>
                      <h4 className="text-xl leading-snug font-semibold">{study.title}</h4>
                      <p className="text-[15px] leading-relaxed text-muted">{study.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {study.stack.slice(0, 4).map((tool) => (
                          <Tag key={tool}>{tool}</Tag>
                        ))}
                      </div>
                      <span className="mt-auto pt-1 text-sm font-medium text-accent">
                        Read the case study <span className="arrow">→</span>
                      </span>
                    </SpotlightCard>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/** Demo link: live app if set, else the case study. `hidden` = duplicate link, out of tab order. */
function DemoLink({
  demo,
  hidden = false,
  className,
  children,
}: {
  demo: Demo;
  hidden?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const a11y = hidden ? ({ "aria-hidden": true, tabIndex: -1 } as const) : {};
  if (demo.demoUrl) {
    return (
      <a href={demo.demoUrl} target="_blank" rel="noopener noreferrer" className={className} {...a11y}>
        {children}
      </a>
    );
  }
  if (demo.caseStudy) {
    return (
      <Link href={caseStudyHref(demo.caseStudy)} className={className} {...a11y}>
        {children}
      </Link>
    );
  }
  return hidden ? <div className={className}>{children}</div> : <>{children}</>;
}

export function Demos() {
  return (
    <section id="demos" className="wrap pt-20">
      <SectionHeading
        eyebrow="Try it yourself"
        title="Demos of what I build"
        intro="Built with production practices: tests, evaluation numbers, Docker, documented APIs. Watch the walkthrough; code is available on request."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {DEMOS.map((demo) => (
          <SpotlightCard key={demo.name} className="flex flex-col gap-3 p-6">
            {demo.status === "live" ? (
              <DemoLink demo={demo} hidden className="block rounded-2xl">
                <SourcelyPreview />
              </DemoLink>
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">
                <DemoLink demo={demo} className="hover:text-accent">
                  {demo.name}
                </DemoLink>
              </h3>
              <Tag accent={demo.status === "live"}>
                {demo.demoUrl ? "Live demo" : demo.status === "live" ? "Demo video" : "Coming soon"}
              </Tag>
            </div>
            <p className="text-[15px] leading-relaxed text-muted">{demo.pitch}</p>
            <div className="flex flex-wrap gap-1.5">
              {demo.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              {demo.demoUrl ? (
                <ButtonLink href={demo.demoUrl} size="md">
                  Open {demo.name} <span className="arrow">↗</span>
                </ButtonLink>
              ) : null}
              {demo.caseStudy ? (
                <ButtonLink
                  href={caseStudyHref(demo.caseStudy)}
                  size="md"
                  variant={demo.demoUrl ? "outline" : "solid"}
                >
                  How it&apos;s built <span className="arrow">→</span>
                </ButtonLink>
              ) : null}
              {demo.codeUrl ? (
                <ButtonLink href={demo.codeUrl} size="md" variant="outline">
                  Code
                </ButtonLink>
              ) : null}
              {demo.status === "soon" ? (
                <div className="building w-full" aria-hidden="true">
                  <span />
                </div>
              ) : null}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="wrap pt-24">
      <SectionHeading eyebrow="Services" title="What I can build for you" />
      <div className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <SpotlightCard key={service.title} className="flex gap-4 p-6">
            <IconTile name={service.icon} />
            <div>
              <h3 className="mb-2 text-[19px] font-semibold">{service.title}</h3>
              <p className="leading-relaxed text-muted">{service.text}</p>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section aria-labelledby="process-title" className="wrap pt-24">
      <p className="eyebrow">How I work</p>
      <h2
        id="process-title"
        className="mt-2 mb-8 text-[clamp(30px,4vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em]"
      >
        From first call to production
      </h2>
      <div className="relative">
        <div className="track max-lg:hidden" aria-hidden="true">
          <span />
        </div>
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="text-center">
              <div className="step" style={{ animationDelay: `${i * 2}s` }} aria-hidden="true">
                {i + 1}
              </div>
              <SpotlightCard className="h-[calc(100%-58px)] p-5 text-left">
                <h3 className="mb-1.5 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.text}</p>
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section aria-label="Tools I use" className="flex flex-col gap-3 pt-20">
      {TOOLS.map((row, i) => (
        <div key={i} className={i ? "marquee reverse" : "marquee"}>
          <div>
            {[...row, ...row].map((tool, j) => (
              <span
                key={`${tool}-${j}`}
                aria-hidden={j >= row.length || undefined}
                className="rounded-full border border-border bg-surface px-3.5 py-2 text-sm whitespace-nowrap text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="wrap grid items-start gap-14 pt-24 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)]"
    >
      <div className="relative max-md:mx-auto max-md:w-full max-md:max-w-[360px] md:sticky md:top-24">
        <div aria-hidden="true" className="field field-a -top-20 -left-24 size-[420px] max-md:hidden" />
        <div className="spin-border">
          {/* Nothing sits on the photo: name and facts are in the panel under it. */}
          <div className="group/photo relative overflow-hidden rounded-[22px] bg-bg">
            <div className="overflow-hidden">
              <Image
                src={profilePhoto}
                alt={`${PROFILE.name}, ${PROFILE.role}`}
                sizes="(max-width: 768px) 90vw, 360px"
                className="photo aspect-[4/5] h-auto w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1 border-t border-border px-4 py-3.5">
              <p className="font-semibold">{PROFILE.name}</p>
              <p className="text-sm text-muted">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {ABOUT.pins.map((pin) => (
                  <span
                    key={pin.text}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
                  >
                    {pin.live ? (
                      <span className="live-dot size-1.5" aria-hidden="true" />
                    ) : (
                      <BookOpen className="size-3" aria-hidden="true" />
                    )}
                    {pin.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="eyebrow">About</p>
        <p className="mt-3 text-lg font-medium text-accent">Hi, I&apos;m {PROFILE.shortName}.</p>
        <h2 className="mt-1 mb-5 text-[clamp(30px,4vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
          {ABOUT.title}
        </h2>
        {ABOUT.paragraphs.map((text) => (
          <p key={text} className="mb-4 text-[17px] leading-[1.7] text-muted">
            {text}
          </p>
        ))}

        <ol className="timeline mt-8 mb-8">
          {ABOUT.timeline.map((item, i) => (
            <li key={item.title} className="relative pb-6 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1.5 left-0 size-3 rounded-full border-2 border-accent-bright",
                  i === 0 ? "live-dot" : "bg-bg",
                )}
              />
              <p className="font-mono text-xs tracking-wide text-muted uppercase">{item.when}</p>
              <h3 className="mt-0.5 font-semibold">{item.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="mb-6 flex flex-wrap gap-2">
          {ABOUT.badges.map((badge) => (
            <Tag key={badge}>{badge}</Tag>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {CONTACT.cv ? (
            <ButtonLink href={withBase(CONTACT.cv)} size="md" download>
              Download CV <span className="arrow">↓</span>
            </ButtonLink>
          ) : null}
          <ButtonLink href={CONTACT.linkedin} size="md" variant="outline">
            LinkedIn
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="wrap pt-24 pb-20">
      <div className="spin-border rounded-[21px]">
        <div className="relative overflow-hidden rounded-[18px] bg-bg px-6 py-12 text-center sm:px-10">
          <div aria-hidden="true" className="field field-a -top-44 -left-36 size-[420px]" />
          <div aria-hidden="true" className="field field-b -right-32 -bottom-48 size-[380px]" />
          <div className="relative flex flex-col items-center gap-4">
            <h2 className="text-[clamp(28px,4vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
              Have documents, data or a process to automate?
            </h2>
            <p className="max-w-[560px] text-[17px] text-muted">
              Tell me what you&apos;re working on. I&apos;ll reply with an honest take on whether AI fits and
              how I&apos;d build it.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <ButtonLink href={whatsappUrl(CONTACT.whatsapp, "Hi Ali, I'd like to talk about a project.")}>
                WhatsApp {CONTACT.phoneDisplay}
              </ButtonLink>
              <ButtonLink href={mailtoUrl(CONTACT.email, "Project enquiry")} variant="outline">
                {CONTACT.email}
              </ButtonLink>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-[15px] text-muted">
              <a
                className="nav-link hover:text-text"
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="nav-link hover:text-text"
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              {CONTACT.cv ? (
                <a className="nav-link hover:text-text" href={withBase(CONTACT.cv)} download>
                  Download CV (PDF)
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
