import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CatCursor } from "@/components/CatCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { CatCursorProvider } from "@/hooks/useCatCursor";
import { MusicProvider } from "@/hooks/useMusic";
import { ThemeProvider } from "@/hooks/useTheme";

export function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <ThemeProvider>
      <MusicProvider>
        <CatCursorProvider>
          <div className="flex min-h-dvh flex-col">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
            >
              Skip to content
            </a>

            <Navbar />

            <MusicPlayer />
            <CatCursor />

            <main id="main" key={pathname} className="flex-1 motion-safe:animate-page-in">
              <Outlet />
            </main>

            <Footer />
          </div>
        </CatCursorProvider>
      </MusicProvider>
    </ThemeProvider>
  );
}
