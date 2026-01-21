import { Home, Kanban, Bell, User, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface Props {
  onCreate: () => void;
}

function BottomNav({ onCreate }: Props) {
  const { pathname } = useLocation();
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-screen-md items-center justify-around px-4 py-3 text-slate-500">
        <Link to="/" className={`flex flex-col items-center text-xs ${isActive("/") ? "text-brand-600" : ""}`}>
          <Home className="h-5 w-5" /> Home
        </Link>
        <Link to="/search" className={`flex flex-col items-center text-xs ${isActive("/search") ? "text-brand-600" : ""}`}>
          <Kanban className="h-5 w-5" /> Board
        </Link>
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg"
          aria-label="Create issue"
          onClick={onCreate}
        >
          <Plus className="h-5 w-5" />
        </button>
        <Link to="/" className="flex flex-col items-center text-xs">
          <Bell className="h-5 w-5" /> Alerts
        </Link>
        <Link to="/member/aline.pm" className={`flex flex-col items-center text-xs ${pathname.startsWith("/member") ? "text-brand-600" : ""}`}>
          <User className="h-5 w-5" /> Profile
        </Link>
      </div>
    </nav>
  );
}

export default BottomNav;
