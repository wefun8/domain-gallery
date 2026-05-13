import { RotateCcw } from "lucide-react";

type EmptyStateProps = {
  copy: {
    eyebrow: string;
    title: string;
    reset: string;
  };
  onReset: () => void;
};

export function EmptyState({ copy, onReset }: EmptyStateProps) {
  return (
    <section className="empty-state" aria-live="polite">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2>{copy.title}</h2>
      <button className="secondary-button" type="button" onClick={onReset}>
        <RotateCcw aria-hidden="true" size={17} />
        {copy.reset}
      </button>
    </section>
  );
}
