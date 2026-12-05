"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ConnectionPair } from "./ConnectionPair";
import { Icon } from "./Icon";

type Kind = "saved" | "connected" | "error" | "info";
type ToastItem = { id: number; text: string; kind: Kind; action?: { label: string; onClick: () => void } };
type Show = (text: string, kind?: Kind, action?: ToastItem["action"]) => void;

const ToastContext = createContext<Show>(() => {});

export function useToast(): Show {
  return useContext(ToastContext);
}

/* Inverted toast: one line, at most one action. Interlock for a connection, check for a saved
   change, alert for an error (role=alert). No amber inside the toast. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<ToastItem | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback<Show>((text, kind = "saved", action) => {
    if (timer.current) clearTimeout(timer.current);
    setItem({ id: Date.now(), text, kind, action });
    timer.current = setTimeout(() => setItem(null), kind === "error" ? 7000 : 4500);
  }, []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-region" aria-live="polite">
        {item ? (
          <div key={item.id} className={`lb-toast${item.kind === "error" ? " lb-toast--critical" : ""}`} role={item.kind === "error" ? "alert" : "status"}>
            {item.kind === "connected" ? <ConnectionPair state="connected" size="sm" /> : null}
            {item.kind === "saved" ? <Icon name="check" /> : null}
            {item.kind === "error" ? <Icon name="alert" /> : null}
            <span>{item.text}</span>
            {item.action ? (
              <button type="button" className="lb-toast-action" onClick={() => { item.action?.onClick(); setItem(null); }}>
                {item.action.label}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}
