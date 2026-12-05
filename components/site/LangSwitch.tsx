"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales } from "@/i18n/routing";

/** Links to the same page in each language. `pathname` is locale-free ("/pricing"). */
export function LangLinks({ pathname }: { pathname: string }) {
  const t = useTranslations("lang");
  const current = useLocale();
  return (
    <nav className="lang-switch" aria-label={t("switch")}>
      {locales.map((l) => (
        <Link key={l} href={pathname as never} locale={l} lang={l} hrefLang={l} aria-current={l === current ? "true" : undefined}>
          {t(`short.${l}`)}
          <span className="sr-only"> {t(l)}</span>
        </Link>
      ))}
    </nav>
  );
}

export function LangSwitch() {
  return <LangLinks pathname={usePathname()} />;
}
