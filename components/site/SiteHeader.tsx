"use client";

import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState } from "react";
import { Icon } from "@/components/lb/Icon";
import { Logo } from "@/components/lb/Logo";
import { Link, usePathname } from "@/i18n/navigation";
import { LangLinks } from "./LangSwitch";

const NAV = [
  { href: "/how-it-works", key: "how" },
  { href: "/pricing", key: "pricing" },
  { href: "/teams", key: "teams" },
  { href: "/faq", key: "faq" },
] as const;

/* The pathname is request data on dynamic routes, so the live header streams in behind a
   static shell (same markup, menu closed) and the rest of the page can still prerender. */
export function SiteHeader({ showOrder = true }: { showOrder?: boolean }) {
  return (
    <Suspense fallback={<HeaderShell showOrder={showOrder} pathname={null} open={false} onToggle={() => {}} />}>
      <LiveHeader showOrder={showOrder} />
    </Suspense>
  );
}

function LiveHeader({ showOrder }: { showOrder: boolean }) {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenOn((typeof v === "function" ? v(open) : v) ? pathname : null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <HeaderShell showOrder={showOrder} pathname={pathname} open={open} onToggle={() => setOpen((o) => !o)} />;
}

function HeaderShell({ showOrder, pathname, open, onToggle }: { showOrder: boolean; pathname: string | null; open: boolean; onToggle: () => void }) {
  const t = useTranslations("nav");
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="site-logo" aria-label={t("home")}>
          <Logo height={24} />
        </Link>
        <nav className="site-nav" aria-label="Lamba">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>{t(n.key)}</Link>
          ))}
        </nav>
        <div className="site-actions">
          <span className="hide-sm"><LangLinks pathname={pathname ?? "/"} /></span>
          <Link href="/login" className="lb-btn lb-btn--plain lb-btn--sm hide-sm">{t("login")}</Link>
          <Link href="/signup" className="lb-btn lb-btn--sm">{t("signup")}</Link>
          {showOrder ? <Link href="/shop/essential" className="lb-btn lb-btn--solid lb-btn--sm hide-sm">{t("order")}</Link> : null}
          <button type="button" className="lb-btn lb-btn--plain menu-button" aria-expanded={open} aria-controls="site-menu" onClick={onToggle} aria-label={open ? t("close") : t("menu")}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open ? (
        <div id="site-menu" className="menu-panel">
          <div className="container stack-2">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>{t(n.key)}</Link>
            ))}
            <Link href="/login">{t("login")}</Link>
            <Link href="/signup">{t("signupLong")}</Link>
            <div className="row" style={{ paddingBlockStart: "var(--space-4)" }}>
              <LangLinks pathname={pathname ?? "/"} />
              {showOrder ? <Link href="/shop/essential" className="lb-btn lb-btn--solid">{t("order")}</Link> : null}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
