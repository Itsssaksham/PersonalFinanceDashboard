import Icon from "./icons";

export default function Wordmark({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-brand">
        <Icon.Logo />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-text">
          Ledger
        </span>
      )}
    </div>
  );
}
