import { useMemo, useState, type ReactNode } from "react";
import { mockData } from "@/data/mockData";
import { Issue } from "@/types";

interface Props {
  value: string;
  onChange: (next: string) => void;
  onSelect: (issueId: string) => void;
  icon?: ReactNode;
}

function highlight(text: string, query: string) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "**$1**");
}

function GlobalSearch({ value, onChange, onSelect, icon }: Props) {
  const [focus, setFocus] = useState(false);

  const results = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return [] as Issue[];
    return mockData.issues
      .filter((issue) => issue.title.toLowerCase().includes(q) || issue.description.toLowerCase().includes(q))
      .slice(0, 6);
  }, [value]);

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus-within:border-brand-500">
        {icon}
        <input
          className="w-full bg-transparent text-sm text-slate-800 outline-none"
          placeholder="Search issues, docs, people"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 120)}
          aria-label="Global search"
        />
      </div>
      {focus && value && results.length > 0 && (
        <div className="absolute left-0 right-0 z-20 mt-2 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          {results.map((item) => (
            <button
              key={item.id}
              type="button"
              className="flex w-full flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left hover:bg-slate-50"
              onMouseDown={() => onSelect(item.id)}
            >
              <span className="text-sm font-semibold text-slate-800" dangerouslySetInnerHTML={{ __html: highlight(item.title, value) }} />
              <span
                className="text-xs text-slate-500"
                dangerouslySetInnerHTML={{
                  __html: highlight(item.description.slice(0, 120), value)
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GlobalSearch;
