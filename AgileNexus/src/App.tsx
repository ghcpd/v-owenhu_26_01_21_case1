import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import FeedPage from "@/features/feed/FeedPage";
import IssueDetailPage from "@/features/issues/IssueDetailPage";
import SearchPage from "@/features/search/SearchPage";
import MemberPage from "@/features/member/MemberPage";
import NavBar from "@/features/layout/NavBar";
import BottomNav from "@/features/layout/BottomNav";
import BackToTop from "@/features/layout/BackToTop";
import IssueCreatorModal from "@/features/issues/IssueCreatorModal";

function App() {
  const [creatorOpen, setCreatorOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <NavBar onCreate={() => setCreatorOpen(true)} />
      <div className="mx-auto flex max-w-screen-xl px-4 pt-4 lg:pt-6">
        <div className="flex-1 lg:w-2/3">
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/issue/:id" element={<IssueDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/member/:username" element={<MemberPage />} />
          </Routes>
        </div>
        <div className="hidden w-1/3 pl-6 lg:block">
          <aside className="sticky top-20 space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-600">Sprint Stats</h3>
              <p className="mt-2 text-sm text-slate-500">
                Review current sprint velocity and capacity on the feed cards.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-600">Team Activity</h3>
              <p className="mt-2 text-sm text-slate-500">Live updates appear in the dashboard feed.</p>
            </div>
          </aside>
        </div>
      </div>
      <BottomNav onCreate={() => setCreatorOpen(true)} />
      <BackToTop />
      <IssueCreatorModal open={creatorOpen} onClose={() => setCreatorOpen(false)} />
    </div>
  );
}

export default App;
