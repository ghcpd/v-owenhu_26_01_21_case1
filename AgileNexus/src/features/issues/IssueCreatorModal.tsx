import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { X, Send } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

function IssueCreatorModal({ open, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [acceptance, setAcceptance] = useState("- [ ] Describe scenario\n- [ ] Expected outcome");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/30 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Create Issue</h2>
          <button aria-label="Close" className="rounded-full p-2 hover:bg-slate-100" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          <div className="flex flex-wrap gap-2 text-sm">
            {["High", "Medium", "Low"].map((p) => (
              <button
                key={p}
                type="button"
                className={`rounded-lg border px-3 py-1 font-medium ${priority === p ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600"}`}
                onClick={() => setPriority(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <textarea
              value={acceptance}
              onChange={(e) => setAcceptance(e.target.value)}
              className="min-h-[220px] rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              placeholder="Acceptance criteria (Markdown supported)"
            />
            <div className="min-h-[220px] rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-800">
              <ReactMarkdown>{acceptance}</ReactMarkdown>
            </div>
          </div>
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            onClick={() => {
              // In a real app we would post to the backend; here we just close and rely on optimistic feed updates elsewhere.
              setTitle("");
              setAcceptance("- [ ] Describe scenario\n- [ ] Expected outcome");
              onClose();
            }}
          >
            <Send className="h-4 w-4" /> Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default IssueCreatorModal;
