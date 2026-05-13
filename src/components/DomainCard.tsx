import { ArrowRight, Eye, Send } from "lucide-react";
import type { DomainItem } from "../types/domain";

type DomainCardProps = {
  domain: DomainItem;
  onSelect: () => void;
};

const statusLabels: Record<DomainItem["status"], string> = {
  inquiry: "Inquiry",
  fixed: "Fixed price",
  reserved: "Reserved",
  not_for_sale: "Not for sale",
  negotiating: "Negotiating"
};

export function DomainCard({ domain, onSelect }: DomainCardProps) {
  return (
    <article className={`domain-card tone-${toneForCategory(domain.category)}`}>
      <div className="card-topline">
        <span className="category-pill">{domain.category}</span>
        <span className={`status-pill status-${domain.status}`}>{statusLabels[domain.status]}</span>
      </div>

      <div className="domain-name-row">
        <h3>{domain.name}</h3>
        <span className="extension-badge">{domain.extension}</span>
      </div>

      <p className="domain-tagline">{domain.tagline}</p>

      <div className="tag-list" aria-label={`${domain.name} tags`}>
        {domain.tags.slice(0, 4).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="card-actions">
        <button type="button" className="secondary-button" onClick={onSelect}>
          <Eye aria-hidden="true" size={17} />
          View Idea
        </button>
        <button type="button" className="text-button" onClick={onSelect}>
          <Send aria-hidden="true" size={16} />
          Inquire
          <ArrowRight aria-hidden="true" size={15} />
        </button>
      </div>
    </article>
  );
}

function toneForCategory(category: string) {
  if (category.includes("Numeric")) {
    return "amber";
  }

  if (category.includes("Cyber")) {
    return "blue";
  }

  if (category.includes("Regional")) {
    return "coral";
  }

  if (category.includes("Identity")) {
    return "sage";
  }

  return "mint";
}
