import { useAuth } from "../context/AuthContext";
import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";
import Icon from "./icons";

export default function Navbar() {
  const { user, logout } = useAuth();
  const initials = (user?.name || "U")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Wordmark />
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-1.5 sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
              {initials}
            </span>
            <div className="leading-tight">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-text">
                {user?.name}
                {user?.isAdmin && (
                  <span className="rounded-md bg-brand/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand">
                    Admin
                  </span>
                )}
              </p>
              <p className="text-[11px] text-muted">{user?.email}</p>
            </div>
          </div>
          <ThemeToggle />
          <button
            onClick={logout}
            className="btn-outline h-9 gap-1.5 px-3"
            title="Sign out"
          >
            <Icon.Logout width={16} height={16} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
