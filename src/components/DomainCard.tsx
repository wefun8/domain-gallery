import { ArrowRight, Eye, Send } from "lucide-react";
import { getDomainDisplay, translateStatus } from "../lib/localization";
import type { DomainItem, Locale } from "../types/domain";

type DomainCardProps = {
  domain: DomainItem;
  locale: Locale;
  copy: {
    tagsAria: (domain: string) => string;
    viewIdea: string;
    inquire: string;
  };
  onSelect: () => void;
};

export function DomainCard({ domain, locale, copy, onSelect }: DomainCardProps) {
  const display = getDomainDisplay(domain, locale);

  return (
    <article className={`domain-card tone-${toneForCategory(domain.category)}`}>
      <div className="card-topline">
        <span className="category-pill">{display.category}</span>
        <span className={`status-pill status-${domain.status}`}>
          {translateStatus(domain.status, locale)}
        </span>
      </div>

      <div className="domain-name-row">
        <h3>{domain.name}</h3>
        <span className="extension-badge">{domain.extension}</span>
      </div>

      <p className="domain-tagline">{display.tagline}</p>

      <div className="tag-list" aria-label={copy.tagsAria(domain.name)}>
        {display.tags.slice(0, 4).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="card-actions">
        <button type="button" className="secondary-button" onClick={onSelect}>
          <Eye aria-hidden="true" size={17} />
          {copy.viewIdea}
        </button>
        <button type="button" className="text-button" onClick={onSelect}>
          <Send aria-hidden="true" size={16} />
          {copy.inquire}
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
