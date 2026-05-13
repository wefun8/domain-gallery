import { useMemo, useState } from "react";
import { domains } from "./data/domains";
import { defaultFilters, filterDomains, getDomainOptions } from "./lib/domainFilters";
import type { DomainFilters, DomainItem } from "./types/domain";
import { Header } from "./components/Header";
import { FilterBar } from "./components/FilterBar";
import { StatsStrip } from "./components/StatsStrip";
import { DomainCard } from "./components/DomainCard";
import { EmptyState } from "./components/EmptyState";
import { DomainModal } from "./components/DomainModal";

export default function App() {
  const [filters, setFilters] = useState<DomainFilters>(defaultFilters);
  const [selectedDomain, setSelectedDomain] = useState<DomainItem | null>(null);

  const options = useMemo(() => getDomainOptions(domains), []);
  const visibleDomains = useMemo(() => filterDomains(domains, filters), [filters]);
  const featuredCount = useMemo(
    () => domains.filter((domain) => domain.featured).length,
    []
  );

  function updateFilters(nextFilters: Partial<DomainFilters>) {
    setFilters((current) => ({ ...current, ...nextFilters }));
  }

  return (
    <div className="app-shell">
      <Header />

      <main>
        <section className="gallery-intro" id="gallery" aria-labelledby="gallery-title">
          <div className="intro-copy">
            <p className="eyebrow">Curated domain shelf</p>
            <h1 id="gallery-title">Brandable domains with a little story attached.</h1>
            <p className="intro-text">
              Browse compact names, numeric collectibles, regional ideas, and technical
              identities. Each domain is framed as a possible brand asset, with purchase
              inquiries one click away.
            </p>
          </div>

          <StatsStrip
            total={domains.length}
            featured={featuredCount}
            categories={options.categories.length}
            extensions={options.extensions.length}
          />
        </section>

        <FilterBar
          filters={filters}
          options={options}
          onChange={updateFilters}
          onReset={() => setFilters(defaultFilters)}
        />

        <section className="results-heading" id="featured" aria-live="polite">
          <div>
            <p className="eyebrow">Showing</p>
            <h2>{visibleDomains.length} domains</h2>
          </div>
          <a className="soft-link" href="#contact">
            Contact for private acquisitions
          </a>
        </section>

        {visibleDomains.length > 0 ? (
          <section className="domain-grid" aria-label="Domain results">
            {visibleDomains.map((domain) => (
              <DomainCard
                key={domain.name}
                domain={domain}
                onSelect={() => setSelectedDomain(domain)}
              />
            ))}
          </section>
        ) : (
          <EmptyState onReset={() => setFilters(defaultFilters)} />
        )}

        <section className="contact-band" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Private inquiries</p>
            <h2 id="contact-title">See a name that fits your next project?</h2>
          </div>
          <a
            className="primary-link"
            href="mailto:hello@example.com?subject=Domain%20portfolio%20inquiry"
          >
            Contact to Buy
          </a>
        </section>
      </main>

      {selectedDomain ? (
        <DomainModal domain={selectedDomain} onClose={() => setSelectedDomain(null)} />
      ) : null}
    </div>
  );
}
