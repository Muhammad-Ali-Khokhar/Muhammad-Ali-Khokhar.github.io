import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = {
  solid: "bg-btn text-btn-text shadow-soft hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--glow)]",
  outline: "border border-border bg-surface text-text hover:-translate-y-0.5 hover:border-accent-bright/60",
  ghost: "text-accent hover:-translate-y-0.5",
} as const;

const SIZES = {
  md: "h-10 rounded-[11px] px-4 text-sm gap-2",
  lg: "h-12 rounded-xl px-5 text-[15px] gap-2",
} as const;

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

/** Button-styled link: next/link for internal paths, <a> for external links and downloads. */
export function ButtonLink({
  href,
  variant = "solid",
  size = "lg",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap",
    "transition-[transform,box-shadow,border-color] duration-200 ease-out-soft",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  if (href.startsWith("/") && !props.download) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export function Tag({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={cn("tag", accent && "tag-accent")}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-[clamp(30px,4vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-[17px] text-muted">{intro}</p> : null}
    </div>
  );
}
