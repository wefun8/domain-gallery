import { RotateCcw } from "lucide-react";

type EmptyStateProps = {
  onReset: () => void;
};

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <section className="empty-state" aria-live="polite">
      <p className="eyebrow">No matches</p>
      <h2>No domains match these filters.</h2>
      <button className="secondary-button" type="button" onClick={onReset}>
        <RotateCcw aria-hidden="true" size={17} />
        Reset filters
      </button>
    </section>
  );
}
