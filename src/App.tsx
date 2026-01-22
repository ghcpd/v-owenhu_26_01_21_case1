import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { BackToTop } from './components/BackToTop';
import { Dashboard } from './pages/Dashboard';
import { IssueDetail } from './pages/IssueDetail';
import { SearchPage } from './pages/SearchPage';
import { MemberProfile } from './pages/MemberProfile';

function App(): JSX.Element {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/issue/:id" element={<IssueDetail />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/member/:username" element={<MemberProfile />} />
          <Route path="/board" element={<Dashboard />} />
          <Route path="/notifications" element={<Dashboard />} />
          <Route path="/create" element={<Dashboard />} />
        </Routes>
        <BottomNav />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
