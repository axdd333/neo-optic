"use client";

import * as React from "react";

export type CursorVariant =
  | "default"
  | "interactive"
  | "button"
  | "lens"
  | "drag"
  | "text"
  | "hidden";

interface CursorContextValue {
  variant: CursorVariant;
  label: string | null;
  setVariant: (variant: CursorVariant) => void;
  setLabel: (label: string | null) => void;
}

const CursorContext = React.createContext<CursorContextValue>({
  variant: "default",
  label: null,
  setVariant: () => undefined,
  setLabel: () => undefined,
});

export function useCursor() {
  return React.useContext(CursorContext);
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = React.useState<CursorVariant>("default");
  const [label, setLabel] = React.useState<string | null>(null);

  const value = React.useMemo(
    () => ({ variant, label, setVariant, setLabel }),
    [variant, label]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}
