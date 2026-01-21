import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { mockData } from "@/data/mockData";
import { FeedItem, Priority } from "@/types";
import { MessageSquare, Link2, Loader2 } from "lucide-react";
import { usePriorityStore } from "@/features/issues/priorityStore";

const PAGE_SIZE = 6;

function FeedPage() {
  const [tab, setTab] = useState<"team" | "mine" | "mentions">("team");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const observerRef = useRef<HTMLDivElement | null>(null);
  const { priorities, setPriority, pending } = usePriorityStore();

  const feed = useMemo(() => {
    const base = [...mockData.feedItems].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (tab === "mine") return base.filter((item) => item.authorId === "u5");
    if (tab === "mentions") return base.filter((item) => item.mentions?.includes("u2"));
    return base;
  }, [tab]);

  useEffect(() => {
    if (!observerRef.current) return;
    const sentinel = observerRef.current;
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setVisible((prev) => Math.min(prev + PAGE_SIZE, feed.length));
      }
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [feed.length]);

  const displayed = feed.slice(0, visible);

  const priorityLabel = (p: Priority) => ({
    High: "text-red-600 bg-red-50",
    Medium: "text-amber-600 bg-amber-50",
    Low: "text-emerald-600 bg-emerald-50"
  }[p]);

  return (
    <section className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <div className="rounded-full border border-slate-200 bg-white p-1 text-sm font-semibold text-slate-700">
          <button
            className={`rounded-full px-3 py-1.5 ${tab === "team" ? "bg-brand-600 text-white" : "text-slate-700"}`}
            onClick={() => setTab("team")}
          >
            Team Updates
          </button>
          <button
            className={`rounded-full px-3 py-1.5 ${tab === "mine" ? "bg-brand-600 text-white" : "text-slate-700"}`}
            onClick={() => setTab("mine")}
          >
            My Tasks
          </button>
          <button
            className={`rounded-full px-3 py-1.5 ${tab === "mentions" ? "bg-brand-600 text-white" : "text-slate-700"}`}
            onClick={() => setTab("mentions")}
          >
            Mentions
          </button>
        </div>
        <span className="text-xs text-slate-500">Infinite feed loads as you scroll.</span>
      </div>

      {displayed.map((item) => (
        <article key={item.id} className="card-hover rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Link to={`/issue/${item.issueId}`} className="text-sm font-semibold text-slate-900 hover:text-brand-600">
                  {item.title}
                </Link>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${priorityLabel(priorities[item.issueId] ?? item.priority)}`}>
                  {priorities[item.issueId] ?? item.priority}
                </span>
                {pending.has(item.issueId) && <Loader2 className="h-4 w-4 animate-spin text-brand-600" />}
                <span className="text-xs text-slate-500">{item.status}</span>
              </div>
              <p className={`text-sm text-slate-600 ${expanded[item.id] ? "read-more expanded" : "read-more"}`}>
                {item.summary}
              </p>
              <button
                className="text-xs font-semibold text-brand-600"
                onClick={() => setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              >
                {expanded[item.id] ? "Show less" : "Read more"}
              </button>
              {item.attachments && item.attachments.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {item.attachments.map((att) => (
                    <a
                      key={att.id}
                      href={att.url}
                      className="flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"
                    >
                      <Link2 className="h-3 w-3" /> {att.title}
                    </a>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>{new Date(item.createdAt).toLocaleString()}</span>
                <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {item.commentCount}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <PriorityButtons
                issueId={item.issueId}
                current={priorities[item.issueId] ?? item.priority}
                setPriority={setPriority}
              />
              <Link to={`/issue/${item.issueId}`} className="text-xs font-semibold text-brand-600">
                Open
              </Link>
            </div>
          </div>
        </article>
      ))}

      <div ref={observerRef} className="h-8" aria-hidden />
    </section>
  );
}

interface PriorityButtonsProps {
  issueId: string;
  current: Priority;
  setPriority: (id: string, p: Priority) => void;
}

function PriorityButtons({ issueId, current, setPriority }: PriorityButtonsProps) {
  const choices: Priority[] = ["High", "Medium", "Low"];
  return (
    <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-semibold">
      {choices.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setPriority(issueId, c)}
          className={`rounded-full px-3 py-1 transition ${current === c ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-white"}`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default FeedPage;
