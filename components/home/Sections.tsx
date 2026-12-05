import { getLocale, getTranslations } from "next-intl/server";
import { Icon } from "@/components/lb/Icon";
import { FaqList } from "@/components/marketing/FaqList";
import { LangPhones, type LangSample } from "@/components/marketing/LangPhones";
import { Link } from "@/i18n/navigation";
import { env } from "@/lib/env";

const FAQ_KEYS = ["app", "phones", "subscription", "lost"] as const;
export type FaqKey = (typeof FAQ_KEYS)[number];

export const SAMPLES = [
  { lang: "fr", dir: "ltr", name: "Sami Ben Salah", role: "Fondateur · AgriAI", city: "Sousse", looking: "Cherche un designer UI/UX" },
  { lang: "ar", dir: "rtl", name: "سامي بن صالح", role: "مؤسس · AgriAI", city: "سوسة", looking: "يبحث عن مصمم UI/UX" },
  { lang: "en", dir: "ltr", name: "Sami Ben Salah", role: "Founder · AgriAI", city: "Sousse", looking: "Looking for a UI/UX designer" },
] as const;

/* FR / AR / EN: the demo profile in three phones. Catalogue fields switch language, free text stays. */
export async function LangPreview() {
  const t = await getTranslations("home");
  const tl = await getTranslations("lang");
  const host = env.publicBaseUrl.replace(/^https?:\/\//, "");
  const locale = await getLocale();
  const ordered = [...SAMPLES].sort((a, b) => Number(b.lang === locale) - Number(a.lang === locale));
  const samples: LangSample[] = await Promise.all(
    ordered.map(async (s) => {
      const tp = await getTranslations({ locale: s.lang, namespace: "profile" });
      return {
        lang: s.lang,
        dir: s.dir,
        language: tl(s.lang),
        name: s.name,
        role: s.role,
        city: s.city,
        looking: s.looking,
        lookingLabel: tp("lookingFor"),
        save: tp("saveContact"),
        send: tp("sendDetailsTo", { name: s.lang === "ar" ? "سامي" : "Sami" }),
        actions: [tp("call"), tp("whatsapp"), tp("email")] as [string, string, string],
      };
    }),
  );
  return (
    <section className="section" aria-labelledby="lang-title">
      <div className="container stack-8">
        <div className="section-head">
          <h2 id="lang-title" className="t-title-1">{t("langTitle")}</h2>
          <p className="t-body muted">{t("langLead")} {t("langRtl")}</p>
        </div>
        <LangPhones samples={samples} url={`${host}/p/demo`} label={t("langCarousel")} prev={t("langPrev")} next={t("langNext")} />
      </div>
    </section>
  );
}

/* What the card does after the tap: a heading beside three rows, not a grid of identical cards. */
export async function Promises() {
  const t = await getTranslations("home");
  const items = [
    { icon: "pin" as const, title: t("rememberTitle"), body: t("rememberBody") },
    { icon: "send" as const, title: t("shareBackTitle"), body: t("shareBackBody") },
    { icon: "power" as const, title: t("foreverTitle"), body: t("foreverBody") },
  ];
  return (
    <section className="section" aria-labelledby="promises-title">
      <div className="container split split--top">
        <div className="section-head">
          <h2 id="promises-title" className="t-title-1">{t("promisesTitle")}</h2>
          <p className="t-body muted">{t("promisesLead")}</p>
        </div>
        <ul className="feature-rows">
          {items.map((i) => (
            <li key={i.title}>
              <span className="ui-panel-icon" aria-hidden="true"><Icon name={i.icon} /></span>
              <div className="stack-1">
                <h3 className="t-title-3">{i.title}</h3>
                <p className="t-body-sm muted">{i.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Where the landing page sends people next: the pricing page and the team offer, no prices here. */
export async function NextSteps() {
  const t = await getTranslations("home");
  return (
    <section className="section" aria-labelledby="more-title">
      <div className="container stack-8">
        <h2 id="more-title" className="t-title-1">{t("moreTitle")}</h2>
        <div className="grid-2">
          <Link href="/pricing" className="ui-panel link-panel">
            <span className="ui-panel-icon" aria-hidden="true"><Icon name="tag" /></span>
            <span className="stack-2">
              <span className="t-title-3">{t("morePriceTitle")}</span>
              <span className="t-body-sm muted">{t("morePriceBody")}</span>
            </span>
            <span className="link-panel-go t-label">{t("morePriceLink")} <Icon name="arrowRight" /></span>
          </Link>
          <Link href="/teams" className="ui-panel link-panel">
            <span className="ui-panel-icon" aria-hidden="true"><Icon name="users" /></span>
            <span className="stack-2">
              <span className="t-title-3">{t("moreTeamsTitle")}</span>
              <span className="t-body-sm muted">{t("moreTeamsBody")}</span>
            </span>
            <span className="link-panel-go t-label">{t("moreTeamsLink")} <Icon name="arrowRight" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function Faq({ limit, keys, headingLevel = 2, title }: { limit?: number; keys?: readonly FaqKey[]; headingLevel?: 1 | 2; title?: string }) {
  const t = await getTranslations("faq");
  const th = await getTranslations("home");
  const shown = keys ?? (limit ? FAQ_KEYS.slice(0, limit) : FAQ_KEYS);
  const H = headingLevel === 1 ? "h1" : "h2";
  const partial = shown.length < FAQ_KEYS.length;
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container split split--top">
        <div className="section-head">
          <H id="faq-title" className="t-title-1">{title ?? t("title")}</H>
          {partial ? <div><Link href="/faq" className="link">{th("faqAll")}</Link></div> : null}
        </div>
        <FaqList items={shown.map((k) => ({ id: k, q: t(`items.${k}.q`), a: t(`items.${k}.a`) }))} />
      </div>
    </section>
  );
}
