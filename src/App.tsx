import { useEffect, useMemo, useState } from "react";
import { domains } from "./data/domains";
import { defaultFilters, filterDomains, getDomainOptions } from "./lib/domainFilters";
import { DEFAULT_LOCALE, uiCopy } from "./lib/localization";
import type { DomainFilters, DomainItem, Locale } from "./types/domain";
import { Header } from "./components/Header";
import { FilterBar } from "./components/FilterBar";
import { StatsStrip } from "./components/StatsStrip";
import { DomainCard } from "./components/DomainCard";
import { EmptyState } from "./components/EmptyState";
import { DomainModal } from "./components/DomainModal";

export default function App() {
  const [filters, setFilters] = useState<DomainFilters>(defaultFilters);
  const [selectedDomain, setSelectedDomain] = useState<DomainItem | null>(null);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  const options = useMemo(() => getDomainOptions(domains), []);
  const copy = uiCopy[locale];
  const visibleDomains = useMemo(() => filterDomains(domains, filters), [filters]);
  const featuredCount = useMemo(
    () => domains.filter((domain) => domain.featured).length,
    []
  );

  function updateFilters(nextFilters: Partial<DomainFilters>) {
    setFilters((current) => ({ ...current, ...nextFilters }));
  }

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  return (
    <div className="app-shell">
      <Header locale={locale} onLocaleChange={setLocale} copy={copy.header} />

      <main>
        <section className="gallery-intro" id="gallery" aria-labelledby="gallery-title">
          <div className="intro-copy">
            <p className="eyebrow">{copy.intro.eyebrow}</p>
            <h1 id="gallery-title">{copy.intro.title}</h1>
            <p className="intro-text">{copy.intro.body}</p>
          </div>

          <StatsStrip
            total={domains.length}
            featured={featuredCount}
            categories={options.categories.length}
            extensions={options.extensions.length}
            labels={copy.stats}
          />
        </section>

        <FilterBar
          filters={filters}
          options={options}
          locale={locale}
          copy={copy.filters}
          sortCopy={copy.sort}
          onChange={updateFilters}
          onReset={() => setFilters(defaultFilters)}
        />

        <section className="results-heading" id="featured" aria-live="polite">
          <div>
            <p className="eyebrow">{copy.results.eyebrow}</p>
            <h2>{copy.results.count(visibleDomains.length)}</h2>
          </div>
          <a className="soft-link" href="#contact">
            {copy.results.privateLink}
          </a>
        </section>

        {visibleDomains.length > 0 ? (
          <section className="domain-grid" aria-label="Domain results">
            {visibleDomains.map((domain) => (
              <DomainCard
                key={domain.name}
                domain={domain}
                locale={locale}
                copy={copy.card}
                onSelect={() => setSelectedDomain(domain)}
              />
            ))}
          </section>
        ) : (
          <EmptyState copy={copy.empty} onReset={() => setFilters(defaultFilters)} />
        )}

        <section className="contact-band" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">{copy.contact.eyebrow}</p>
            <h2 id="contact-title">{copy.contact.title}</h2>
          </div>
          <a
            className="primary-link"
            href={`mailto:hello@example.com?subject=${encodeURIComponent(copy.contact.subject)}`}
          >
            {copy.contact.cta}
          </a>
        </section>
      </main>

      {selectedDomain ? (
        <DomainModal
          domain={selectedDomain}
          locale={locale}
          copy={copy.modal}
          onClose={() => setSelectedDomain(null)}
        />
      ) : null}
    </div>
  );
}
