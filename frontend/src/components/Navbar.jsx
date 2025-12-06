import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-slate-900 border-b border-slate-700">
      <h1 className="text-xl font-semibold text-white">
        Personal Finance Dashboard
      </h1>
      <div className="flex items-center gap-4">
        <span className="text-slate-300 text-sm">
          {user?.name} • {user?.email}
        </span>
        <button
          onClick={logout}
          className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white text-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
