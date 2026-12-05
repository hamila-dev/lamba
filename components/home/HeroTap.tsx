"use client";

import { useEffect, useState } from "react";
import { ConnectionPair } from "@/components/lb/ConnectionPair";
import { Icon } from "@/components/lb/Icon";
import { Phone } from "@/components/marketing/Phone";

export type HeroSample = { name: string; role: string; city: string; lookingLabel: string; looking: string; save: string; initials: string };

/* The hero's one orchestrated moment: the profile Sami's card opens, shown in a phone as it really looks,
   while the Interlock beside it closes its 6px gap and Sami's half lights amber (240ms), then the toast
   reads "Connected with Sami". Reduced motion: shown closed. The phone is a picture, hidden from screen readers. */
export function HeroTap({ you, connected, cardUrl, sample }: { you: string; connected: string; cardUrl: string; sample: HeroSample }) {
  const [state, setState] = useState<"met" | "connected">("met");
  useEffect(() => {
    const t = window.setTimeout(() => setState("connected"), 700);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="hero-stage" data-state={state}>
      <div className="hero-phone-wrap" aria-hidden="true">
        <Phone url={cardUrl} className="hero-phone">
          <div className="hero-screen">
            <div className="pf-card">
              <div className="pf-cover">
                <img src="/brand/lamba-horizontal-reversed.svg" alt="" width={100} height={18} className="pf-cover-logo" />
                <Icon name="tap" className="pf-cover-tap" />
              </div>
              <div className="pf-id">
                <div className="pf-avatar"><span>{sample.initials}</span></div>
                <p className="pf-name">{sample.name}</p>
                <p className="pf-role">{sample.role}</p>
                <p className="pf-city"><Icon name="pin" /> {sample.city}</p>
              </div>
              <div className="pf-looking">
                <p className="pf-looking-label">{sample.lookingLabel}</p>
                <p className="pf-looking-text">{sample.looking}</p>
              </div>
            </div>
            <span className="lb-btn lb-btn--solid pf-save">{sample.save}</span>
          </div>
        </Phone>
      </div>
      <div className="hero-float">
        <div className="hero-pair">
          <ConnectionPair state={state} a={you} b="S" size="lg" label={state === "connected" ? connected : undefined} />
        </div>
        <div className="hero-toast" aria-live="polite">
          {state === "connected" ? (
            <div className="lb-toast">
              <ConnectionPair state="connected" size="sm" />
              <span>{connected}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
