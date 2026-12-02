import { Link } from "react-router-dom";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pb-24">
      <div className="mx-auto grid w-full max-w-3xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8">
        <div>
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">{profile.location}</p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <Link
              to="/about#contact"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 sm:col-span-2">
          <p className="font-mono text-xs text-muted">
            &copy; {year} {profile.name}
          </p>
          <p className="font-mono text-xs text-muted">$ sudo rm -rf *</p>
        </div>
      </div>
    </footer>
  );
}
