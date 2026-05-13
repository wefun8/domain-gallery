import { RotateCcw, Search, SlidersHorizontal, Star } from "lucide-react";
import type { DomainFilters } from "../types/domain";

type FilterOptions = {
  categories: string[];
  extensions: string[];
  statuses: string[];
};

type FilterBarProps = {
  filters: DomainFilters;
  options: FilterOptions;
  onChange: (filters: Partial<DomainFilters>) => void;
  onReset: () => void;
};

const statusLabels: Record<string, string> = {
  inquiry: "Inquiry",
  fixed: "Fixed price",
  reserved: "Reserved",
  not_for_sale: "Not for sale",
  negotiating: "Negotiating"
};

export function FilterBar({ filters, options, onChange, onReset }: FilterBarProps) {
  return (
    <section className="filter-panel" id="categories" aria-label="Domain filters">
      <label className="search-field">
        <Search aria-hidden="true" size={18} />
        <span className="sr-only">Search domains</span>
        <input
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Search domain, tag, story..."
        />
      </label>

      <div className="filter-controls">
        <label>
          <span>Category</span>
          <select
            value={filters.category}
            onChange={(event) => onChange({ category: event.target.value })}
          >
            <option value="all">All categories</option>
            {options.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Extension</span>
          <select
            value={filters.extension}
            onChange={(event) => onChange({ extension: event.target.value })}
          >
            <option value="all">All extensions</option>
            {options.extensions.map((extension) => (
              <option key={extension} value={extension}>
                {extension}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Status</span>
          <select
            value={filters.status}
            onChange={(event) => onChange({ status: event.target.value })}
          >
            <option value="all">All status</option>
            {options.statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status] ?? status}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value as DomainFilters["sort"] })}
          >
            <option value="recommended">Recommended</option>
            <option value="shortest">Shortest</option>
            <option value="extension">Extension</option>
            <option value="newest">Newest</option>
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
          Featured
        </button>
        <button className="ghost-button" type="button" onClick={onReset}>
          <RotateCcw aria-hidden="true" size={17} />
          Reset
        </button>
        <span className="filter-chip" aria-hidden="true">
          <SlidersHorizontal size={16} />
          Curated
        </span>
      </div>
    </section>
  );
}
