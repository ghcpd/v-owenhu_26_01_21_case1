import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Plus, LayoutGrid, Bell } from "lucide-react";
import GlobalSearch from "@/features/layout/GlobalSearch";

interface Props {
  onCreate: () => void;
}

const workspaces = ["Core", "Mobile", "Platform", "Research"];

function NavBar({ onCreate }: Props) {
  const [workspace, setWorkspace] = useState(workspaces[0]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const navLinks = useMemo(
    () => [
      { label: "Home", to: "/" },
      { label: "Search", to: "/search" },
      { label: "Team", to: "/member/aline.pm" }
    ],
    []
  );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-screen-xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold text-slate-800">
          <LayoutGrid className="h-5 w-5 text-brand-600" /> AgileNexus
        </Link>

        <select
          aria-label="Workspace switcher"
          className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:border-brand-400 focus:border-brand-500 focus:outline-none lg:block"
          value={workspace}
          onChange={(e) => setWorkspace(e.target.value)}
        >
          {workspaces.map((ws) => (
            <option key={ws}>{ws}</option>
          ))}
        </select>

        <div className="flex-1">
          <GlobalSearch
            value={q}
            onChange={setQ}
            onSelect={(id) => navigate(`/issue/${id}`)}
            icon={<Search className="h-4 w-4 text-slate-500" />}
          />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm text-slate-600 hover:text-brand-600">
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            onClick={onCreate}
          >
            <Plus className="mr-1 inline h-4 w-4" /> Create
          </button>
          <button
            type="button"
            className="rounded-full border border-slate-200 p-2 hover:border-brand-500 hover:text-brand-600"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
          onClick={() => navigate("/search")}
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

export default NavBar;
