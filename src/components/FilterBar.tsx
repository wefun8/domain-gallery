import { RotateCcw, Search, SlidersHorizontal, Star } from "lucide-react";
import { translateCategory, translateStatus } from "../lib/localization";
import type { DomainFilters, DomainStatus, Locale } from "../types/domain";

type FilterOptions = {
  categories: string[];
  extensions: string[];
  statuses: string[];
};

type FilterBarProps = {
  filters: DomainFilters;
  options: FilterOptions;
  locale: Locale;
  copy: {
    aria: string;
    searchSr: string;
    searchPlaceholder: string;
    category: string;
    allCategories: string;
    extension: string;
    allExtensions: string;
    status: string;
    allStatus: string;
    sort: string;
    featured: string;
    reset: string;
    curated: string;
  };
  sortCopy: Record<DomainFilters["sort"], string>;
  onChange: (filters: Partial<DomainFilters>) => void;
  onReset: () => void;
};

export function FilterBar({
  filters,
  options,
  locale,
  copy,
  sortCopy,
  onChange,
  onReset
}: FilterBarProps) {
  return (
    <section className="filter-panel" id="categories" aria-label={copy.aria}>
      <label className="search-field">
        <Search aria-hidden="true" size={18} />
        <span className="sr-only">{copy.searchSr}</span>
        <input
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder={copy.searchPlaceholder}
        />
      </label>

      <div className="filter-controls">
        <label>
          <span>{copy.category}</span>
          <select
            value={filters.category}
            onChange={(event) => onChange({ category: event.target.value })}
          >
            <option value="all">{copy.allCategories}</option>
            {options.categories.map((category) => (
              <option key={category} value={category}>
                {translateCategory(category, locale)}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>{copy.extension}</span>
          <select
            value={filters.extension}
            onChange={(event) => onChange({ extension: event.target.value })}
          >
            <option value="all">{copy.allExtensions}</option>
            {options.extensions.map((extension) => (
              <option key={extension} value={extension}>
                {extension}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>{copy.status}</span>
          <select
            value={filters.status}
            onChange={(event) => onChange({ status: event.target.value })}
          >
            <option value="all">{copy.allStatus}</option>
            {options.statuses.map((status) => (
              <option key={status} value={status}>
                {translateStatus(status as DomainStatus, locale)}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>{copy.sort}</span>
          <select
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value as DomainFilters["sort"] })}
          >
            <option value="recommended">{sortCopy.recommended}</option>
            <option value="shortest">{sortCopy.shortest}</option>
            <option value="extension">{sortCopy.extension}</option>
            <option value="newest">{sortCopy.newest}</option>
          </select>
        </label>
      </div>

      <div className="filter-actions">
        <button
          className={`toggle-button ${filters.featuredOnly ? "is-active" : ""}`}
          type="button"
          onClick={() => onChange({ featuredOnly: !filters.featuredOnly })}
          aria-pressed={filters.featuredOnly}
        >
          <Star aria-hidden="true" size={17} />
          {copy.featured}
        </button>
        <button className="ghost-button" type="button" onClick={onReset}>
          <RotateCcw aria-hidden="true" size={17} />
          {copy.reset}
        </button>
        <span className="filter-chip" aria-hidden="true">
          <SlidersHorizontal size={16} />
          {copy.curated}
        </span>
      </div>
    </section>
  );
}
