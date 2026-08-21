/** Cerrajeros, capítulo uno — compact language control for visitors arriving in either language. */
import type { SiteLanguage } from "@/lib/i18n";

export function LanguageToggle({ language, onChange }: { language: SiteLanguage; onChange: (language: SiteLanguage) => void }) {
  return <div className="language-toggle" aria-label="Language selector">
    <button type="button" onClick={() => onChange("es")} aria-pressed={language === "es"} className={language === "es" ? "active" : ""}>ES</button>
    <span>/</span>
    <button type="button" onClick={() => onChange("en")} aria-pressed={language === "en"} className={language === "en" ? "active" : ""}>EN</button>
  </div>;
}
