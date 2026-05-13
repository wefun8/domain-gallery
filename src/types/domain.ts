export type DomainStatus = "inquiry" | "fixed" | "reserved" | "not_for_sale" | "negotiating";
export type PriceType = "inquiry" | "fixed" | "hidden";
export type SortMode = "recommended" | "shortest" | "extension" | "newest";

export type DomainItem = {
  name: string;
  extension: string;
  category: string;
  tags: string[];
  status: DomainStatus;
  priceType: PriceType;
  price: number | null;
  featured: boolean;
  tagline: string;
  story: string;
  useCases: string[];
};

export type DomainFilters = {
  search: string;
  category: string;
  extension: string;
  status: string;
  featuredOnly: boolean;
  sort: SortMode;
};
