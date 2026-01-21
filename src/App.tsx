import { Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { Dashboard } from '@/features/dashboard/Dashboard'
import { IssueDetail } from '@/features/issues/IssueDetail'
import { SearchPage } from '@/features/search/SearchPage'
import { MemberProfile } from '@/features/members/MemberProfile'

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/issue/:id" element={<IssueDetail />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/member/:username" element={<MemberProfile />} />
      </Routes>
    </MainLayout>
  )
}

export default App
