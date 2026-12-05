import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Faq, LangPreview, NextSteps, Promises, SAMPLES } from "@/components/home/Sections";
import { HeroTap } from "@/components/home/HeroTap";
import { TapStory } from "@/components/home/TapStory";
import { Link } from "@/i18n/navigation";
import { env } from "@/lib/env";
import { alternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternates(locale, "") };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tp = await getTranslations("profile");
  const host = env.publicBaseUrl.replace(/^https?:\/\//, "");
  const steps = [1, 2, 3, 4].map((n) => ({ title: t(`step${n}`), body: t(`step${n}Body`) }));
  return (
    <>
      <section className="hero">
        <div className="container split hero-grid">
          <div className="stack-6 hero-copy">
            <h1 className="t-display">{t("title")}</h1>
            <p className="t-body">{t("lead")}</p>
            <div className="hero-cta">
              <Link href="/shop/essential" className="lb-btn lb-btn--solid">{t("order")}</Link>
              <Link href="/signup" className="lb-btn">{t("freeCta")}</Link>
            </div>
            <p className="t-body-sm muted">{t("freeNote")}</p>
            <div className="hero-links">
              <a className="link" href="/p/demo">{t("seeLive")}</a>
              <Link href="/pricing" className="link">{t("seePricing")}</Link>
            </div>
          </div>
          <HeroTap you={t("you")} connected={t("connectedWith", { name: locale === "ar" ? "سامي" : "Sami" })} cardUrl={`${host}/p/demo`}
            sample={{ ...(SAMPLES.find((x) => x.lang === locale) ?? SAMPLES[0]), initials: "SB", lookingLabel: tp("lookingFor"), save: tp("saveContact"), looking: (SAMPLES.find((x) => x.lang === locale) ?? SAMPLES[0]).looking }} />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split split--top">
          <div className="section-head">
            <h2 className="t-title-1">{t("freeTitle")}</h2>
            <p className="t-body muted">{t("freeLead")}</p>
          </div>
          <form action={`/${locale}/signup`} method="get" className="ui-panel claim-form">
            <div className="lb-field">
              <label htmlFor="claim-handle">{t("freeLabel")}</label>
              <div className="input-prefix handle-input" dir="ltr">
                <span aria-hidden="true">{host}/p/</span>
                <input id="claim-handle" name="handle" className="lb-input" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={40} pattern="[a-zA-Z0-9-]{3,40}" placeholder={t("freePlaceholder")} />
              </div>
            </div>
            <button type="submit" className="lb-btn lb-btn--solid">{t("freeSubmit")}</button>
            <p className="t-body-sm muted">{t("freeAfter")}</p>
          </form>
        </div>
      </section>
      <TapStory
        title={t("storyTitle")}
        lead={t("storyLead")}
        steps={steps}
        where={t("stageWhere")}
        places={t("stagePlaces")}
        connected={t("connectedWith", { name: locale === "ar" ? "سامي" : "Sami" })}
        progress={[1, 2, 3, 4].map((n) => t("progress", { n }))}
        cardUrl={`${host}/p/demo`}
      />
      <Promises />
      <LangPreview />
      <NextSteps />
      <Faq limit={4} />
    </>
  );
}
