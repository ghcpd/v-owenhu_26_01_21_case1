import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mockData } from "@/data/mockData";

const tabs = ["Assigned Tasks", "Reported Issues", "Documentation", "Bookmarked", "Following"] as const;

type Tab = (typeof tabs)[number];

function MemberPage() {
  const { username } = useParams<{ username: string }>();
  const profile = mockData.users.find((u) => u.username === username);
  const [tab, setTab] = useState<Tab>("Assigned Tasks");

  const assignments = useMemo(() => mockData.issues.filter((i) => i.assigneeId === (profile?.id ?? "")), [profile]);
  const reported = useMemo(() => mockData.issues.filter((i) => i.reporterId === (profile?.id ?? "")), [profile]);

  if (!profile) return <div className="p-4">Member not found.</div>;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="h-20 rounded-xl bg-gradient-to-r from-brand-600 to-slate-900" />
        <div className="-mt-10 flex items-end gap-4">
          <img src={profile.avatar} alt={profile.name} className="h-20 w-20 rounded-2xl border-4 border-white object-cover" />
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{profile.name}</h1>
            <p className="text-sm text-slate-600">{profile.role}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-700">{profile.bio}</p>
        <div className="mt-4 grid grid-cols-3 gap-3 text-sm text-slate-700">
          <Stat label="Story Points" value={profile.storyPointsCompleted.toString()} />
          <Stat label="Velocity" value={`${profile.velocity} / sprint`} />
          <Stat label="Workload" value={`${Math.round(profile.workload * 100)}%`} />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
          {tabs.map((t) => (
            <button
              key={t}
              className={`rounded-full px-3 py-1 ${tab === t ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700"}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {tab === "Assigned Tasks" && assignments.map((iss) => <IssueRow key={iss.id} id={iss.id} title={iss.title} sprint={iss.sprint} />)}
          {tab === "Reported Issues" && reported.map((iss) => <IssueRow key={iss.id} id={iss.id} title={iss.title} sprint={iss.sprint} />)}
          {tab === "Documentation" && <p className="text-sm text-slate-600">Documentation articles are curated from the knowledge base.</p>}
          {tab === "Bookmarked" && <p className="text-sm text-slate-600">Bookmarks sync across devices (mocked).</p>}
          {tab === "Following" && (
            <div className="flex flex-wrap gap-2 text-sm">
              {profile.teamFollowing.map((id) => {
                const teammate = mockData.users.find((u) => u.id === id);
                return teammate ? (
                  <span key={teammate.id} className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    {teammate.name}
                  </span>
                ) : null;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-lg font-semibold text-slate-900">{value}</div>
    </div>
  );
}

function IssueRow({ id, title, sprint }: { id: string; title: string; sprint: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2 text-sm">
      <Link to={`/issue/${id}`} className="font-semibold text-slate-800 hover:text-brand-600">{title}</Link>
      <span className="text-xs text-slate-500">{sprint}</span>
    </div>
  );
}

export default MemberPage;
