import { Send } from "lucide-react";
import { localeNames } from "../lib/localization";
import type { Locale } from "../types/domain";

type HeaderProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  copy: {
    ariaHome: string;
    navGallery: string;
    navFeatured: string;
    navCategories: string;
    navContact: string;
    contact: string;
    languageLabel: string;
  };
};

const locales: Locale[] = ["zh", "en"];

export function Header({ locale, onLocaleChange, copy }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#gallery" aria-label={copy.ariaHome}>
        <span className="brand-symbol">NS</span>
        <span>Name Shelf</span>
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#gallery">{copy.navGallery}</a>
        <a href="#featured">{copy.navFeatured}</a>
        <a href="#categories">{copy.navCategories}</a>
        <a href="#contact">{copy.navContact}</a>
      </nav>

      <div className="header-actions">
        <div className="language-toggle" aria-label={copy.languageLabel}>
          {locales.map((item) => (
            <button
              key={item}
              className={locale === item ? "is-active" : ""}
              type="button"
              onClick={() => onLocaleChange(item)}
              aria-pressed={locale === item}
            >
              {localeNames[item]}
            </button>
          ))}
        </div>

        <a className="header-cta" href="#contact">
          <Send aria-hidden="true" size={17} />
          {copy.contact}
        </a>
      </div>
    </header>
  );
}
