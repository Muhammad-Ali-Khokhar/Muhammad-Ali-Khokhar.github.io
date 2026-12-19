import { CONTACT, PROFILE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-7">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <span className="flex gap-5">
          <a
            className="nav-link hover:text-text"
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a className="nav-link hover:text-text" href="#top">
            Back to top ↑
          </a>
        </span>
      </div>
    </footer>
  );
}
