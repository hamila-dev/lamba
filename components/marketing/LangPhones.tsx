"use client";

import { Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "@ui-sdk/react/carousel";
import { Icon } from "@/components/lb/Icon";
import { Phone } from "./Phone";
import { RealCard } from "./RealCard";

export type LangSample = {
  lang: string;
  dir: "ltr" | "rtl";
  language: string;
  name: string;
  role: string;
  city: string;
  lookingLabel: string;
  looking: string;
  save: string;
  send: string;
  actions: [string, string, string];
};

/* The demo profile in French, Arabic and English, each in a phone. On phones and tablets the phones
   are a carousel you swipe; from 960px all three fit and the controls hide themselves. */
export function LangPhones({ samples, url, label, prev, next }: { samples: LangSample[]; url: string; label: string; prev: string; next: string }) {
  return (
    <Carousel aria-label={label} slidesPerPage="auto" className="lang-carousel">
      <CarouselPrevious aria-label={prev} className="lang-carousel-btn"><Icon name="arrowLeft" /></CarouselPrevious>
      <CarouselViewport className="lang-carousel-viewport">
        <CarouselContent className="lang-carousel-content">
          {samples.map((s) => (
            <CarouselItem key={s.lang} aria-label={s.language} className="lang-slide">
              <p className="lang-slide-tag t-label">{s.language}</p>
              <Phone url={url}>
                <div className="lang-screen" lang={s.lang} dir={s.dir}>
                  <RealCard name={s.name} role={s.role} url={url} />
                  <p className="lang-city"><Icon name="pin" /> {s.city}</p>
                  <ul className="lang-quick" aria-hidden="true">
                    {(["phone", "message", "mail"] as const).map((icon, i) => (
                      <li key={icon}><span className="lang-quick-icon"><Icon name={icon} /></span>{s.actions[i]}</li>
                    ))}
                  </ul>
                  <div className="lang-looking">
                    <p className="lang-looking-label">{s.lookingLabel}</p>
                    <p className="lang-looking-text">{s.looking}</p>
                  </div>
                  <span className="lb-btn lb-btn--solid lang-save" aria-hidden="true">{s.save}</span>
                  <span className="lang-send" aria-hidden="true"><Icon name="send" /> {s.send}</span>
                </div>
              </Phone>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselNext aria-label={next} className="lang-carousel-btn"><Icon name="arrowRight" /></CarouselNext>
      <CarouselIndicatorGroup aria-label={label} className="lang-carousel-dots">
        {samples.map((s, i) => <CarouselIndicator key={s.lang} page={i + 1} aria-label={s.language} />)}
      </CarouselIndicatorGroup>
    </Carousel>
  );
}
