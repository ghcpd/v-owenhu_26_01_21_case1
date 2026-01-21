import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { mockData } from "@/data/mockData";
import { Issue, IssueComment, Priority, Status } from "@/types";
import { usePriorityStore } from "@/features/issues/priorityStore";
import { Check, Clock3, ListChecks } from "lucide-react";

function IssueDetailPage() {
  const { id } = useParams<{ id: string }>();
  const issue = mockData.issues.find((i) => i.id === id);
  const { priorities, setPriority, pending } = usePriorityStore();
  const [historySort, setHistorySort] = useState<"activity" | "time">("activity");

  if (!issue) return <div className="p-4">Issue not found.</div>;

  const activePriority = priorities[issue.id] ?? issue.priority;

  const history = useMemo(() => {
    const list = [...issue.history];
    return historySort === "time"
      ? list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      : list.sort((a, b) => a.type.localeCompare(b.type));
  }, [issue.history, historySort]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{issue.project} · {issue.sprint}</p>
            <h1 className="text-2xl font-semibold text-slate-900">{issue.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <Tag label={issue.status} tone="slate" />
              <Tag label={activePriority} tone={activePriority === "High" ? "red" : activePriority === "Medium" ? "amber" : "emerald"} />
              <span className="text-xs text-slate-500">Updated {new Date(issue.updatedAt).toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <PriorityPills current={activePriority} onSelect={(p) => setPriority(issue.id, p)} pending={pending.has(issue.id)} />
            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-brand-500">
              Assign to Me
            </button>
            <button className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800">Log Work</button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="sticky top-16 mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-sm font-semibold text-slate-800">Specification</h2>
              <FloatingBar status={issue.status} onStatusChange={(s) => console.log("status change", s)} />
            </div>
            <div className="prose prose-slate max-w-none text-sm leading-relaxed">
              <ReactMarkdown>{issue.description}</ReactMarkdown>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">History</h3>
              <div className="rounded-full bg-slate-100 p-1 text-xs font-semibold text-slate-700">
                <button
                  className={`rounded-full px-3 py-1 ${historySort === "activity" ? "bg-brand-600 text-white" : ""}`}
                  onClick={() => setHistorySort("activity")}
                >
                  Activity
                </button>
                <button
                  className={`rounded-full px-3 py-1 ${historySort === "time" ? "bg-brand-600 text-white" : ""}`}
                  onClick={() => setHistorySort("time")}
                >
                  Time
                </button>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              {history.map((h) => (
                <li key={h.id} className="flex items-start justify-between rounded-lg bg-slate-50 px-3 py-2">
                  <div className="text-slate-700">{h.summary}</div>
                  <span className="text-xs text-slate-500">{new Date(h.createdAt).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">Discussion</h3>
            <div className="space-y-3">
              {issue.comments.map((c) => (
                <CommentThread key={c.id} comment={c} depth={0} />
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:col-span-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-slate-800">People</h4>
            <p className="mt-2 text-sm text-slate-600">Assignee: {issue.assigneeId}</p>
            <p className="text-sm text-slate-600">Reporter: {issue.reporterId}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-slate-800">Attachments</h4>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              {issue.attachments?.map((att) => (
                <li key={att.id} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" /> {att.title}
                </li>
              )) ?? <li>No attachments</li>}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Tag({ label, tone }: { label: string; tone: "slate" | "red" | "amber" | "emerald" }) {
  const toneMap: Record<"slate" | "red" | "amber" | "emerald", string> = {
    slate: "bg-slate-100 text-slate-700",
    red: "bg-red-50 text-red-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700"
  } as const;
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneMap[tone]}`}>{label}</span>;
}

function PriorityPills({ current, onSelect, pending }: { current: Priority; onSelect: (p: Priority) => void; pending: boolean }) {
  const pills: Priority[] = ["High", "Medium", "Low"];
  return (
    <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-semibold">
      {pills.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          className={`rounded-full px-3 py-1 transition ${current === p ? "bg-brand-600 text-white" : "text-slate-700 hover:bg-white"}`}
        >
          {p} {pending && current === p ? "…" : ""}
        </button>
      ))}
    </div>
  );
}

function FloatingBar({ status, onStatusChange }: { status: Status; onStatusChange: (s: Status) => void }) {
  const statuses: Status[] = ["To Do", "In Progress", "Done"];
  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm">
      <Clock3 className="h-4 w-4 text-slate-500" />
      {statuses.map((s) => (
        <button
          key={s}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${status === s ? "bg-brand-600 text-white" : "text-slate-700"}`}
          onClick={() => onStatusChange(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function CommentThread({ comment, depth }: { comment: IssueComment; depth: number }) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
      <div className="text-sm text-slate-800">{comment.message}</div>
      <div className="text-xs text-slate-500">{new Date(comment.createdAt).toLocaleString()}</div>
      {comment.children?.map((child) => (
        <div key={child.id} className="pl-4">
          <CommentThread comment={child} depth={depth + 1} />
        </div>
      ))}
    </div>
  );
}

export default IssueDetailPage;
