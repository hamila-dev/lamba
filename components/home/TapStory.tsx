"use client";

import { useEffect, useRef, useState } from "react";
import { ConnectionPair } from "@/components/lb/ConnectionPair";
import { Icon } from "@/components/lb/Icon";
import { Phone } from "@/components/marketing/Phone";
import { RealCard } from "@/components/marketing/RealCard";

type Step = { title: string; body: string };

/* "How a tap works": a pinned stage driven by scroll position (no animation library, never
   autoplays). Reduced motion or no script: the final frame and all four steps as a list. */
export function TapStory({ title, lead, steps, where, places, connected, progress, cardUrl }: {
  title: string;
  lead: string;
  steps: Step[];
  where: string;
  places: string;
  connected: string;
  progress: string[];
  cardUrl: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
        setStep(Math.min(3, Math.floor(p * 4)));
        el.style.setProperty("--story-progress", String(p));
      });
    };
    setLive(true);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const shown = live ? step : 3;
  return (
    <section ref={ref} className={`story${live ? " story--live" : ""}`} aria-labelledby="story-title" data-step={shown}>
      <div className="story-pin">
        <div className="container story-grid">
          <div className="stack-6">
            <div className="stack-2">
              <h2 id="story-title" className="t-title-1">{title}</h2>
              <p className="t-body muted">{lead}</p>
            </div>
            <ol className="story-steps">
              {steps.map((s, i) => (
                <li key={s.title} aria-current={live && i === shown ? "step" : undefined} data-active={!live || i === shown}>
                  <span className="story-num" aria-hidden="true">{i + 1}</span>
                  <div className="stack-2">
                    <h3 className="t-title-3">{s.title}</h3>
                    <p className="t-body-sm muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            {live ? (
              <div className="story-progress" aria-hidden="true">
                <span className="story-progress-bar" />
                <span className="t-caption muted">{progress[shown]}</span>
              </div>
            ) : null}
          </div>
          <div className="story-stage" aria-hidden="true">
            <div className="story-card"><RealCard name="Sami Ben Salah" role="AgriAI" url={cardUrl} /></div>
            <Phone className="story-phone">
              <div className="story-screen">
                <div className="story-frame story-frame--profile">
                  <div className="story-avatar">SB</div>
                  <p className="t-title-3">Sami Ben Salah</p>
                  <p className="t-caption muted">AgriAI · Sousse</p>
                  <span className="lb-btn lb-btn--block lb-btn--sm"><Icon name="download" /> {steps[1].title}</span>
                </div>
                <div className="story-frame story-frame--where">
                  <p className="t-label">{where}</p>
                  <div className="row">
                    {places.split(" · ").map((p, i) => (
                      <span key={p} className="lb-chip" aria-pressed={i === 0}>{p}</span>
                    ))}
                  </div>
                </div>
                <div className="story-frame story-frame--done">
                  <ConnectionPair state={shown === 3 ? "connected" : "met"} a="Y" b="S" />
                  <div className="lb-toast"><ConnectionPair state="connected" size="sm" /><span>{connected}</span></div>
                </div>
              </div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
