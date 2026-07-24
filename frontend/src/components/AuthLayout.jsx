import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";
import Icon from "./icons";

const highlights = [
  "Net worth, cash flow & portfolio in one view",
  "Live stock & crypto prices, refreshed daily",
  "Category insights and one-click CSV export",
];

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-bg lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Brand / marketing panel */}
      <aside className="relative hidden overflow-hidden bg-brand-strong lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(120% 120% at 0% 0%, #6366F1 0%, #4338CA 45%, #1E1B4B 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{ background: "#818CF8" }}
        />

        <div className="relative z-10 flex items-center gap-2.5 text-white">
          <Icon.Logo />
          <span className="font-display text-lg font-bold tracking-tight">
            Ledger
          </span>
        </div>

        <div className="relative z-10 max-w-md">
          {/* floating stat preview */}
          <div className="mb-10 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
            <p className="text-xs font-medium text-white/70">Total net worth</p>
            <p className="mt-1 font-display text-3xl font-bold tabular text-white">
              ₹18,42,600
            </p>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-emerald-300">
              <Icon.Trend width={16} height={16} />
              <span className="font-semibold tabular">+12.4%</span>
              <span className="text-white/50">this quarter</span>
            </div>
            <svg viewBox="0 0 320 80" className="mt-4 w-full" fill="none">
              <defs>
                <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 60 L40 52 L80 58 L120 40 L160 46 L200 28 L240 32 L280 16 L320 20 L320 80 L0 80 Z"
                fill="url(#spark)"
              />
              <path
                d="M0 60 L40 52 L80 58 L120 40 L160 46 L200 28 L240 32 L280 16 L320 20"
                stroke="#C7D2FE"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h2 className="font-display text-3xl font-bold leading-tight text-white">
            Every rupee, accounted for.
          </h2>
          <ul className="mt-6 space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-white/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15">
                  <Icon.Trend width={12} height={12} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-white/50">
          Secured with JWT authentication · Your data stays private.
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-screen flex-col justify-center px-5 py-12 sm:px-10 lg:px-16">
        <div className="absolute right-5 top-5 flex items-center gap-3">
          <ThemeToggle />
        </div>

        <div className="mx-auto w-full max-w-sm animate-fade-up">
          <div className="mb-8 lg:hidden">
            <Wordmark />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-text">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
