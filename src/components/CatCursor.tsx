import { useEffect } from "react";
import { useCatCursor } from "@/hooks/useCatCursor";

declare global {
  interface Window {
    startPetCursor?: () => void;
    stopPetCursor?: () => void;
    __petDance?: boolean;
  }
}

let scriptPromise: Promise<void> | null = null;

function loadPetCursorScript() {
  if (window.startPetCursor) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-pet-cursor="true"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load pet_cursor.js")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = `${import.meta.env.BASE_URL}pet_cursor.js`;
    script.async = true;
    script.dataset.petCursor = "true";
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Failed to load pet_cursor.js"));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

function isFinePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function CatCursor() {
  const { enabled } = useCatCursor();

  useEffect(() => {
    if (!enabled || !isFinePointer()) return;

    let cancelled = false;

    void loadPetCursorScript()
      .then(() => {
        if (cancelled) return;
        window.startPetCursor?.();
      })
      .catch(() => {
        // Script load failed; cursor stays default.
      });

    return () => {
      cancelled = true;
      window.stopPetCursor?.();
    };
  }, [enabled]);

  return null;
}
