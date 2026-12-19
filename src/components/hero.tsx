import { HeroScene } from "@/components/hero-scene";
import { PointerGlow } from "@/components/pointer-glow";
import { ButtonLink } from "@/components/ui";
import { CONTACT, PROFILE } from "@/content/site";
import { whatsappUrl, withBase } from "@/lib/links";

export function Hero() {
  const words = PROFILE.headline.split(" ");
  return (
    <PointerGlow>
      <div aria-hidden="true" className="field field-a -top-64 -left-44 size-[640px]" />
      <div aria-hidden="true" className="field field-b top-10 -right-40 size-[560px]" />
      <div aria-hidden="true" className="grid-lines" />
      <div aria-hidden="true" className="pointer-glow" />

      <section className="wrap grid items-center gap-10 pt-20 pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pt-24">
        <div className="flex flex-col gap-6">
          <span className="rise inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface px-3.5 py-1.5 text-[13px] text-muted">
            <span className="live-dot size-2" />
            Available for projects · {PROFILE.location}
          </span>
          <h1 className="text-[clamp(40px,5.4vw,64px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">
            {words.map((word, i) => (
              <span key={i}>
                <span className="word" style={{ animationDelay: `${i * 0.035}s` }}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="rise max-w-[560px] text-[19px] leading-relaxed text-muted [animation-delay:.5s]">
            {PROFILE.intro}
          </p>
          <div className="rise flex flex-wrap gap-3 [animation-delay:.6s]">
            <ButtonLink href="/#work">
              See my work <span className="arrow">→</span>
            </ButtonLink>
            <ButtonLink href={whatsappUrl(CONTACT.whatsapp)} variant="outline">
              Message on WhatsApp
            </ButtonLink>
            {CONTACT.cv ? (
              <ButtonLink href={withBase(CONTACT.cv)} variant="ghost" download>
                Download CV
              </ButtonLink>
            ) : null}
          </div>
          <p className="rise text-[15px] text-muted [animation-delay:.7s]">
            Building now:{" "}
            <span className="roll" aria-hidden="true">
              {[...PROFILE.rolling, PROFILE.rolling[0]].map((phrase, i) => (
                <span key={i}>{phrase}</span>
              ))}
            </span>
            <span className="sr-only">{PROFILE.rolling.join(", ")}</span>
          </p>
        </div>
        <HeroScene />
      </section>
    </PointerGlow>
  );
}
