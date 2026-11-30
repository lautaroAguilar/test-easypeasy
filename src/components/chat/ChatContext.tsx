"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type ChatUI = {
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Abre el chat y, si se pasa texto, lo envía como pregunta. */
  ask: (question?: string) => void;
  pending: string | null;
  clearPending: () => void;
};

const ChatUIContext = createContext<ChatUI | null>(null);

export function ChatUIProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<string | null>(null);

  const ask = useCallback((question?: string) => {
    setOpen(true);
    if (question) setPending(question);
  }, []);

  const clearPending = useCallback(() => setPending(null), []);

  const value = useMemo(() => ({ open, setOpen, ask, pending, clearPending }), [open, ask, pending, clearPending]);
  return <ChatUIContext.Provider value={value}>{children}</ChatUIContext.Provider>;
}

export function useChatUI() {
  const ctx = useContext(ChatUIContext);
  if (!ctx) throw new Error("useChatUI debe usarse dentro de <ChatUIProvider>");
  return ctx;
}
