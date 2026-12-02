/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CatCursorContextValue = {
  enabled: boolean;
  toggle: () => void;
  setEnabled: (enabled: boolean) => void;
};

const STORAGE_KEY = "cat-cursor-enabled";
const CatCursorContext = createContext<CatCursorContextValue | null>(null);

function readStoredEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "0";
  } catch {
    return true;
  }
}

export function CatCursorProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabledState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return readStoredEnabled();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch {
      // Storage can be blocked. The cursor still toggles for this tab.
    }
  }, [enabled]);

  const setEnabled = useCallback((next: boolean) => {
    setEnabledState(next);
  }, []);

  const toggle = useCallback(() => {
    setEnabledState((current) => !current);
  }, []);

  const value = useMemo(
    () => ({ enabled, toggle, setEnabled }),
    [enabled, toggle, setEnabled],
  );

  return <CatCursorContext.Provider value={value}>{children}</CatCursorContext.Provider>;
}

export function useCatCursor() {
  const context = useContext(CatCursorContext);
  if (!context) {
    throw new Error("useCatCursor must be used within CatCursorProvider");
  }
  return context;
}
