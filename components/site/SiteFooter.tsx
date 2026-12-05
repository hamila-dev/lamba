import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/lb/Logo";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="stack">
          <Logo height={22} />
          <p className="t-body-sm">{t("tagline")}</p>
          <p className="t-caption">{t("seller")}</p>
        </div>
        <div className="stack-2">
          <h2 className="t-label" style={{ margin: 0, color: "var(--ink)" }}>{t("product")}</h2>
          <ul className="footer-links">
            <li><Link href="/how-it-works">{nav("how")}</Link></li>
            <li><Link href="/pricing">{nav("pricing")}</Link></li>
            <li><Link href="/teams">{nav("teams")}</Link></li>
            <li><Link href="/faq">{nav("faq")}</Link></li>
          </ul>
        </div>
        <div className="stack-2">
          <h2 className="t-label" style={{ margin: 0, color: "var(--ink)" }}>{t("legal")}</h2>
          <ul className="footer-links">
            <li><Link href="/legal/sales">{t("sales")}</Link></li>
            <li><Link href="/legal/terms">{t("terms")}</Link></li>
            <li><Link href="/legal/privacy">{t("privacy")}</Link></li>
            <li><Link href="/legal/notice">{t("notice")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
