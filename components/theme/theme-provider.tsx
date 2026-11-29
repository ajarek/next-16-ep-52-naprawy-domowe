"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
};

const STORAGE_KEY = "punkt-napraw-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const ThemeContext = createContext<ThemeContextValue | null>(null);
const preferenceListeners = new Set<() => void>();
let memoryPreference: ThemePreference | null = null;

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      memoryPreference = stored;
      return stored;
    }
  } catch {
    // localStorage może być niedostępny (np. tryb prywatny) — używamy wartości z pamięci.
  }
  return memoryPreference ?? "system";
}

function getPreferenceSnapshot(): ThemePreference {
  return readPreference();
}

function getServerPreferenceSnapshot(): ThemePreference {
  return "system";
}

function subscribePreference(listener: () => void) {
  preferenceListeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) listener();
  }

  window.addEventListener("storage", handleStorage);
  return () => {
    preferenceListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function setPreference(next: ThemePreference) {
  memoryPreference = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Brak dostępu do localStorage nie blokuje zmiany motywu w bieżącej sesji.
  }
  preferenceListeners.forEach((listener) => listener());
}

function getSystemDarkSnapshot(): boolean {
  return window.matchMedia(DARK_QUERY).matches;
}

function getServerSystemDarkSnapshot(): boolean {
  return false;
}

function subscribeSystemDark(listener: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(
    subscribePreference,
    getPreferenceSnapshot,
    getServerPreferenceSnapshot,
  );
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    getServerSystemDarkSnapshot,
  );
  const resolved: ResolvedTheme =
    preference === "system" ? (systemDark ? "dark" : "light") : preference;

  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  return (
    <ThemeContext.Provider value={{ preference, resolved, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme musi być użyte wewnątrz ThemeProvider.");
  }
  return context;
}
