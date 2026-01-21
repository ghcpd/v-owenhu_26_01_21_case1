import { useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { mockData } from "@/data/mockData";
import { Issue, Priority } from "@/types";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const projects = Array.from(new Set(mockData.issues.map((i) => i.project)));
const sprints = Array.from(new Set(mockData.issues.map((i) => i.sprint)));
const priorities: Priority[] = ["High", "Medium", "Low"];

function highlight(text: string, keyword: string) {
  if (!keyword) return text;
  const regex = new RegExp(`(${keyword})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

function SearchPage() {
  const query = useQuery();
  const q = query.get("q") ?? "";
  const [project, setProject] = useState("All");
  const [sprint, setSprint] = useState("All");
  const [member, setMember] = useState("All");
  const [priority, setPriority] = useState<Priority | "All">("All");
  const [sort, setSort] = useState("recent");

  const results = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    let list: Issue[] = mockData.issues.filter((i) =>
      keyword ? i.title.toLowerCase().includes(keyword) || i.description.toLowerCase().includes(keyword) : true
    );
    if (project !== "All") list = list.filter((i) => i.project === project);
    if (sprint !== "All") list = list.filter((i) => i.sprint === sprint);
    if (member !== "All") list = list.filter((i) => i.assigneeId === member || i.reporterId === member);
    if (priority !== "All") list = list.filter((i) => i.priority === priority);
    if (sort === "priority") list = list.sort((a, b) => priorities.indexOf(a.priority) - priorities.indexOf(b.priority));
    if (sort === "recent") list = list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    return list;
  }, [q, project, sprint, member, priority, sort]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-semibold text-slate-900">Advanced Search</h1>
        <div className="mt-3 grid gap-3 md:grid-cols-3 lg:grid-cols-5">
          <Select label="Project" value={project} onChange={setProject} options={["All", ...projects]} />
          <Select label="Sprint" value={sprint} onChange={setSprint} options={["All", ...sprints]} />
          <Select label="Member" value={member} onChange={setMember} options={["All", ...mockData.users.map((u) => u.id)]} />
          <Select label="Priority" value={priority} onChange={(v) => setPriority(v as Priority | "All")} options={["All", ...priorities]} />
          <Select label="Sort" value={sort} onChange={setSort} options={["recent", "priority"]} />
        </div>
      </div>

      <div className="space-y-3">
        {results.map((issue) => (
          <div key={issue.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <Link to={`/issue/${issue.id}`} className="text-base font-semibold text-slate-900 hover:text-brand-600" dangerouslySetInnerHTML={{ __html: highlight(issue.title, q) }} />
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{issue.priority}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600" dangerouslySetInnerHTML={{ __html: highlight(issue.description.slice(0, 200), q) }} />
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
              <span>Project: {issue.project}</span>
              <span>Sprint: {issue.sprint}</span>
              <span>Assignee: {issue.assigneeId}</span>
              <span>Updated: {new Date(issue.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
        {results.length === 0 && <p className="text-sm text-slate-600">No results match this query.</p>}
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="text-sm text-slate-600">
      <span className="block text-xs text-slate-500">{label}</span>
      <select
        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SearchPage;
