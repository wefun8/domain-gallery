import { useState } from "react";
import { Mail, X } from "lucide-react";
import type { DomainItem } from "../types/domain";

type DomainModalProps = {
  domain: DomainItem;
  onClose: () => void;
};

const statusLabels: Record<DomainItem["status"], string> = {
  inquiry: "Available by inquiry",
  fixed: "Fixed price",
  reserved: "Reserved",
  not_for_sale: "Not for sale",
  negotiating: "Negotiating"
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function DomainModal({ domain, onClose }: DomainModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    offer: "",
    message: `I'm interested in ${domain.name}.`
  });

  const priceText =
    domain.priceType === "fixed" && domain.price
      ? currency.format(domain.price)
      : "Contact for acquisition details";

  const mailSubject = `Inquiry about ${domain.name}`;
  const mailBody = [
    `Hi, I am interested in ${domain.name}.`,
    "",
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Offer or budget: ${form.offer}`,
    "",
    `Message: ${form.message}`
  ].join("\r\n");
  const mailHref = `mailto:hello@example.com?${new URLSearchParams({
    subject: mailSubject,
    body: mailBody
  }).toString()}`;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="domain-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="domain-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="icon-button close-button" type="button" onClick={onClose}>
          <X aria-hidden="true" size={20} />
          <span className="sr-only">Close domain detail</span>
        </button>

        <div className="modal-copy">
          <p className="eyebrow">{domain.category}</p>
          <h2 id="domain-modal-title">{domain.name}</h2>
          <p className="modal-tagline">{domain.tagline}</p>

          <div className="modal-meta">
            <span>{statusLabels[domain.status]}</span>
            <span>{priceText}</span>
          </div>

          <p>{domain.story}</p>

          <div className="modal-section">
            <h3>Suggested uses</h3>
            <div className="use-case-list">
              {domain.useCases.map((useCase) => (
                <span key={useCase}>{useCase}</span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3>Tags</h3>
            <div className="tag-list">
              {domain.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <form className="inquiry-form">
          <label>
            <span>Domain</span>
            <input value={domain.name} readOnly />
          </label>
          <label>
            <span>Name</span>
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            <span>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label>
            <span>Offer or budget</span>
            <input
              name="offer"
              inputMode="text"
              value={form.offer}
              onChange={(event) => setForm({ ...form, offer: event.target.value })}
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
            />
          </label>

          <div className="form-actions">
            <a className="primary-link" href={mailHref}>
              <Mail aria-hidden="true" size={17} />
              Open Email
            </a>
          </div>
        </form>
      </section>
    </div>
  );
}
