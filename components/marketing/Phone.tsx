import type { ReactNode } from "react";

/* A phone drawn as the object it is: graphite body, side buttons, the island and a status bar.
   Like the card faces, the hardware keeps its own colours whatever the theme; the screen shows the Day page. */
export function Phone({ children, className, url }: { children: ReactNode; className?: string; url?: string }) {
  return (
    <div className={`phone${className ? ` ${className}` : ""}`}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true" dir="ltr">
          <span>9:41</span>
          <span className="phone-island" />
          <svg viewBox="0 0 40 12" className="phone-icons"><rect x="0" y="7" width="3" height="5" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="20" y="1.5" width="17" height="9" rx="2.5" fill="none" stroke="currentColor" /><rect x="22" y="3.5" width="11" height="5" rx="1" /><rect x="38" y="4.5" width="1.5" height="3" rx=".75" /></svg>
        </div>
        {url ? <div className="phone-url" aria-hidden="true" dir="ltr">{url}</div> : null}
        <div className="phone-body">{children}</div>
      </div>
    </div>
  );
}
