import { useEffect } from "react";
import Icon from "./icons";

export default function Toast({ toast, onDone, duration = 3200 }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [toast, onDone, duration]);

  if (!toast) return null;
  const success = toast.tone === "success";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <div
        className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-card-lg animate-fade-up ${
          success
            ? "border-pos/30 bg-pos/10 text-pos"
            : "border-neg/30 bg-neg/10 text-neg"
        }`}
      >
        <span
          className={`grid h-5 w-5 place-items-center rounded-full ${
            success ? "bg-pos/20" : "bg-neg/20"
          }`}
        >
          {success ? (
            <Icon.Trend width={13} height={13} />
          ) : (
            <Icon.Close width={13} height={13} />
          )}
        </span>
        {toast.message}
      </div>
    </div>
  );
}
