import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "@/data/profile";
import { useCatCursor } from "@/hooks/useCatCursor";
import { usePosts } from "@/hooks/usePosts";
import { useTheme, type Theme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";
import { meow } from "@/lib/meow";

function navLinkClass(isActive: boolean) {
  return cn(
    "flex min-h-11 items-center font-mono text-sm sm:min-h-0 sm:py-2",
    isActive
      ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
      : "text-muted hover:text-ink",
  );
}

export function Navbar() {
  const { posts } = usePosts();
  const { theme, toggleTheme } = useTheme();
  const { enabled: catEnabled, toggle: toggleCat } = useCatCursor();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { to: "/", label: "Home", end: true },
    { to: "/about", label: "About", end: false },
    { to: "/projects", label: "Projects", end: false },
    ...(posts.length > 0 ? [{ to: "/blogs", label: "Blogs", end: false }] : []),
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <Link
          to="/"
          onClick={meow}
          className="text-sm font-semibold tracking-tight sm:text-base"
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 sm:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => navLinkClass(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleCat}
            aria-label={catEnabled ? "Disable cat cursor" : "Enable cat cursor"}
            aria-pressed={catEnabled}
            title={catEnabled ? "Disable cat cursor" : "Enable cat cursor"}
            className={cn(
              "flex size-11 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-ink hover:text-ink [@media(hover:none),(pointer:coarse)]:hidden",
              catEnabled && "border-ink text-ink",
            )}
          >
            <CatIcon />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="flex size-11 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-ink hover:text-ink sm:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn("border-t border-line sm:hidden", open ? "block" : "hidden")}
      >
        <ul className="mx-auto flex w-full max-w-3xl flex-col px-5">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(isActive)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function CatIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6l2-2 3 3h6l3-3 2 2-1 4h1v2H3V10h1l-1-4Z" />
      <path d="M7 12v4a5 5 0 0 0 10 0v-4" />
      <circle cx="9.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "dark") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
        <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10 2.5v1.5M10 16v1.5M2.5 10H4M16 10h1.5M4.7 4.7l1 1M14.3 14.3l1 1M15.3 4.7l-1 1M5.7 14.3l-1 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
      <path
        d="M16.2 12.4A6.7 6.7 0 0 1 7.6 3.8a6.8 6.8 0 1 0 8.6 8.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
      <path
        d="M3 6h14M3 10h14M3 14h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
      <path
        d="m5 5 10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
