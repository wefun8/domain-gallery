import type { DomainFilters, DomainItem } from "../types/domain";

export const defaultFilters: DomainFilters = {
  search: "",
  category: "all",
  extension: "all",
  status: "all",
  featuredOnly: false,
  sort: "recommended"
};

export function getDomainOptions(domains: DomainItem[]) {
  return {
    categories: Array.from(new Set(domains.map((domain) => domain.category))).sort(),
    extensions: Array.from(new Set(domains.map((domain) => domain.extension))).sort(),
    statuses: Array.from(new Set(domains.map((domain) => domain.status))).sort()
  };
}

export function filterDomains(domains: DomainItem[], filters: DomainFilters): DomainItem[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = domains.filter((domain) => {
    const searchable = [
      domain.name,
      domain.extension,
      domain.category,
      ...Object.values(domain.tagline),
      ...Object.values(domain.story),
      ...domain.tags,
      ...domain.useCases.flatMap((useCase) => Object.values(useCase))
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = query.length === 0 || searchable.includes(query);
    const matchesCategory = filters.category === "all" || domain.category === filters.category;
    const matchesExtension = filters.extension === "all" || domain.extension === filters.extension;
    const matchesStatus = filters.status === "all" || domain.status === filters.status;
    const matchesFeatured = !filters.featuredOnly || domain.featured;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesExtension &&
      matchesStatus &&
      matchesFeatured
    );
  });

  return filtered.sort((left, right) => compareDomains(left, right, filters.sort, domains));
}

function compareDomains(
  left: DomainItem,
  right: DomainItem,
  sort: DomainFilters["sort"],
  source: DomainItem[]
) {
  if (sort === "shortest") {
    return left.name.length - right.name.length || left.name.localeCompare(right.name);
  }

  if (sort === "extension") {
    return left.extension.localeCompare(right.extension) || left.name.localeCompare(right.name);
  }

  if (sort === "newest") {
    return source.indexOf(left) - source.indexOf(right);
  }

  if (left.featured !== right.featured) {
    return left.featured ? -1 : 1;
  }

  return source.indexOf(left) - source.indexOf(right);
}
