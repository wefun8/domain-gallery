import { useEffect, useState } from "react";
import { Mail, X } from "lucide-react";
import { getDomainDisplay, translateModalStatus } from "../lib/localization";
import type { DomainItem, Locale } from "../types/domain";

type DomainModalProps = {
  domain: DomainItem;
  locale: Locale;
  copy: {
    close: string;
    suggestedUses: string;
    tags: string;
    priceInquiry: string;
    formDomain: string;
    formName: string;
    formEmail: string;
    formOffer: string;
    formMessage: string;
    defaultMessage: (domain: string) => string;
    mailSubject: (domain: string) => string;
    mailGreeting: (domain: string) => string;
    mailName: string;
    mailEmail: string;
    mailOffer: string;
    mailMessage: string;
    openEmail: string;
  };
  onClose: () => void;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function DomainModal({ domain, locale, copy, onClose }: DomainModalProps) {
  const display = getDomainDisplay(domain, locale);
  const [form, setForm] = useState({
    name: "",
    email: "",
    offer: "",
    message: copy.defaultMessage(domain.name)
  });

  useEffect(() => {
    setForm((current) => ({
      ...current,
      message: copy.defaultMessage(domain.name)
    }));
  }, [copy, domain.name]);

  const priceText =
    domain.priceType === "fixed" && domain.price
      ? currency.format(domain.price)
      : copy.priceInquiry;

  const mailSubject = copy.mailSubject(domain.name);
  const mailBody = [
    copy.mailGreeting(domain.name),
    "",
    `${copy.mailName}: ${form.name}`,
    `${copy.mailEmail}: ${form.email}`,
    `${copy.mailOffer}: ${form.offer}`,
    "",
    `${copy.mailMessage}: ${form.message}`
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
          <span className="sr-only">{copy.close}</span>
        </button>

        <div className="modal-copy">
          <p className="eyebrow">{display.category}</p>
          <h2 id="domain-modal-title">{domain.name}</h2>
          <p className="modal-tagline">{display.tagline}</p>

          <div className="modal-meta">
            <span>{translateModalStatus(domain.status, locale)}</span>
            <span>{priceText}</span>
          </div>

          <p>{display.story}</p>

          <div className="modal-section">
            <h3>{copy.suggestedUses}</h3>
            <div className="use-case-list">
              {display.useCases.map((useCase) => (
                <span key={useCase}>{useCase}</span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3>{copy.tags}</h3>
            <div className="tag-list">
              {display.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <form className="inquiry-form">
          <label>
            <span>{copy.formDomain}</span>
            <input value={domain.name} readOnly />
          </label>
          <label>
            <span>{copy.formName}</span>
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            <span>{copy.formEmail}</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label>
            <span>{copy.formOffer}</span>
            <input
              name="offer"
              inputMode="text"
              value={form.offer}
              onChange={(event) => setForm({ ...form, offer: event.target.value })}
            />
          </label>
          <label>
            <span>{copy.formMessage}</span>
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
              {copy.openEmail}
            </a>
          </div>
        </form>
      </section>
    </div>
  );
}
