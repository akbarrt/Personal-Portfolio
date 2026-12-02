import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";

type SocialLinkProps = {
  href: string;
  label: string;
  children: ReactNode;
};

function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex size-11 items-center justify-center rounded-sm text-muted transition-colors hover:bg-canvas hover:text-ink active:bg-line active:text-ink focus-visible:outline-offset-4"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-5 pt-10 pb-24 sm:px-8">
      <div className="mb-2 flex justify-end">
        <Link
          to="/about#contact"
          className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-3 font-mono text-xs text-muted transition-colors hover:text-accent hover:underline active:text-ink active:underline focus-visible:outline-offset-2"
        >
          Contact
        </Link>
      </div>

      <div className="rounded-xl border border-line bg-surface px-4 py-1.5 sm:px-5 sm:py-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-mono text-sm text-ink">$ sudo rm -rf *</p>

            <nav aria-label="Social links" className="flex flex-wrap items-center gap-1">
              <SocialLink href={profile.links.github} label="GitHub profile">
                <GitHubIcon />
              </SocialLink>
              <SocialLink href={profile.links.linkedin} label="LinkedIn profile">
                <LinkedInIcon />
              </SocialLink>
              {profile.links.instagram ? (
                <SocialLink href={profile.links.instagram} label="Instagram profile">
                  <InstagramIcon />
                </SocialLink>
              ) : null}
            </nav>
          </div>
          <p className="ml-auto self-end font-mono text-xs text-muted sm:self-auto">
            © {new Date().getFullYear()} {profile.name}
          </p>

        </div>
      </div>
    </footer>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
