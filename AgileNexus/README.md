# AgileNexus

AgileNexus is a professional-grade Agile/Scrum UI sample for backlog management, sprint visibility, and knowledge sharing. It focuses on rapid signal loops for product owners, scrum masters, and engineers through dense-yet-readable layouts.

## Features
- **Priority Interaction (optimistic):** High/Medium/Low buttons are mutually exclusive and flip instantly in the UI; a lightweight pending state resolves after a mock latency to mirror server acknowledgement without blocking interaction.
- **Board Feed (infinite):** The homepage renders a high-density activity feed with tab filters (Team, My Tasks, Mentions) and an IntersectionObserver sentinel to stream additional items without full reloads. Long items support smooth "Read More" expansion.
- Dashboard: Sticky top nav with workspace switcher and instant global search; bottom nav for mobile.
- Issue Detail: Status and priority controls, sortable history (Activity/Time), nested comments, and a floating interaction bar for quick status updates.
- Search & Filter: Advanced filters (project, sprint, member, priority) plus sorting (recent, priority) with highlighted keyword hits in titles/descriptions.
- Member Profile: Cover header, role/bio, performance stats (velocity, story points, workload), tabs for assigned/reported tasks, documentation, bookmarks, and following.
- Issue Creator: Floating modal with Markdown preview for acceptance criteria; Markdown rendering via React Markdown.

## Setup
1. Install Node.js 18+ and pnpm.
2. From the project root, run `start.bat` (Windows) which installs dependencies and starts Vite on http://localhost:5173.
3. Manual steps (optional):
   - `pnpm install`
   - `pnpm dev`

## Architecture
- **Build tooling:** Vite + React 18 + TypeScript (strict), Tailwind CSS, lucide-react icons, shadcn-style primitives (utility-first), Zustand (optimistic priority store), TanStack Query provider.
- **Routing:** React Router with routes for `/`, `/issue/:id`, `/search`, `/member/:username`.
- **Feature folders:**
  - `src/features/feed` – dashboard feed with infinite scroll and priority chips.
  - `src/features/issues` – issue detail, creator modal, optimistic priority store.
  - `src/features/search` – advanced search/filters with highlighting.
  - `src/features/member` – profile view and task tabs.
  - `src/features/layout` – navbar, global search, bottom nav, back-to-top.
  - `src/data` – strictly typed mock data for issues (10+), users (5), comments (nested), sprint stats.
- **Styling:** Tailwind with custom brand palette; 1200px centered layout on desktop; mobile bottom navigation.
- **UI behaviors:**
  - Priority state updates immediately and shows a pending spinner while the mock request completes.
  - Feed/tab switching and infinite scroll occur client-side without reloads.
  - Long descriptions expand with smooth CSS max-height transitions.
  - Global search returns instant results while typing.
