# 🎬 AgileNexus Features Demo Guide

This guide walks you through all implemented features with step-by-step testing scenarios.

## 🏠 Feature 1: Feed / Dashboard Homepage

### Access
Navigate to: `http://localhost:5173/`

### What to Test

#### A. Tab Navigation (No Page Reload)
1. **Default View**: "Team Updates" tab is active
   - ✅ Shows all team activities
   - ✅ Blue underline indicates active tab

2. **Click "My Tasks" tab**
   - ✅ Feed filters to show only tasks assigned to Sarah Chen
   - ✅ Page does NOT reload
   - ✅ Tab switches instantly

3. **Click "Mentions" tab**
   - ✅ Shows only activities where user was mentioned
   - ✅ Smooth transition

#### B. Infinite Scroll
1. **Scroll to bottom of feed**
   - ✅ Loading spinner appears
   - ✅ More activities load automatically
   - ✅ New items append to list
   - ✅ Eventually shows "No more activities" message

#### C. Issue Cards
Each card should display:
- ✅ Issue ID (e.g., ANP-101)
- ✅ Priority badge (High/Medium/Low) with color
- ✅ Status badge (To Do/In Progress/Done)
- ✅ Issue title (clickable)
- ✅ Truncated description
- ✅ Comment count icon + number
- ✅ Attachment icon + count (if any)
- ✅ Assignee avatar and name

#### D. Read More / Expand (Smooth Transition)
1. **Find a card with "Read More" button**
   - Example: ANP-101 (OAuth Authentication)

2. **Click "Read More"**
   - ✅ Description expands smoothly (CSS transition)
   - ✅ Full text displays
   - ✅ Button text changes to "Show less"
   - ✅ Chevron icon rotates 180°

3. **Click "Show less"**
   - ✅ Text collapses smoothly
   - ✅ Returns to truncated view

#### E. Right Sidebar (Desktop Only)
**Sprint Progress Widget**:
- ✅ Shows current sprint name
- ✅ Progress bar (67/115 = 58%)
- ✅ Completed vs Total points

**Team Activity**:
- ✅ Lists 5 team members
- ✅ Shows velocity for each
- ✅ Clickable to view profiles

**Quick Stats**:
- ✅ Issues closed this week
- ✅ Active issues count
- ✅ Team velocity

---

## 📝 Feature 2: Issue Detail Page

### Access
Click any issue card from the dashboard

### What to Test

#### A. Priority Ranking System (Mutually Exclusive + Optimistic UI)

**This is a KEY feature demonstrating advanced UX patterns**

1. **Open Issue ANP-101 (OAuth Authentication)**
   - URL: `http://localhost:5173/issue/ANP-101`

2. **Observe initial state**
   - ✅ Current priority highlighted (e.g., "High" is active)
   - ✅ Other priorities are gray/inactive

3. **Click "Medium" priority button**
   - ✅ **INSTANT UPDATE** (optimistic UI)
   - ✅ Medium button highlights in yellow
   - ✅ High button deselects automatically
   - ✅ Low button remains inactive
   - ✅ Smooth color transition
   - ✅ No loading spinner
   - ✅ Check browser console: "Priority updated" message after 500ms

4. **Click "Low" priority button**
   - ✅ Low highlights in blue
   - ✅ Medium deselects
   - ✅ Only ONE priority active at a time

5. **Click same priority again**
   - ✅ Stays selected (doesn't toggle off)
   - ✅ Mutually exclusive behavior enforced

**Key Behavior**: The priority changes INSTANTLY in the UI (optimistic update), then the "server" confirms in the background. Users don't wait!

#### B. Action Buttons

**Assign to Me**:
1. **Click "Assign to Me" button**
   - ✅ Button text might change to "Unassign"
   - ✅ Assignee updates in sidebar
   - ✅ Immediate visual feedback

**Log Work**:
- ✅ Button is clickable (functionality placeholder)

**Status Updates**:
- ✅ Buttons available based on current status

#### C. Markdown Rendering

1. **Scroll to Description section**
   - ✅ Markdown is fully rendered:
     - Headers (## Overview)
     - Bullet lists with checkboxes
     - Code blocks with syntax
     - Bold and italic text

2. **Example in ANP-101**:
   - ✅ "## Overview" renders as H2
   - ✅ Checkboxes display properly
   - ✅ Code snippets have formatting

#### D. Attachments

**For issues with attachments** (e.g., ANP-101, ANP-102):
- ✅ Thumbnail images display
- ✅ Attachment count shown
- ✅ Click opens in new tab

#### E. Comments Section

**Add Comment**:
1. **Type in comment textarea**
   - ✅ Placeholder: "Add a comment... (Markdown supported)"

2. **Click "Comment" button**
   - ✅ Console logs the comment
   - ✅ Button disabled when textarea empty

**View Comments**:
- ✅ Each comment shows:
  - Author avatar
  - Author name (clickable)
  - Timestamp (e.g., "2 days ago")
  - Comment text

**Nested Replies** (Two-level):
- ✅ Some comments have replies indented
- ✅ Reply avatars slightly smaller
- ✅ Clear visual hierarchy

**Sort Comments**:
1. **Click "Time" button**
   - ✅ Comments reorder by timestamp
   - ✅ Button highlights in blue

2. **Click "Activity" button**
   - ✅ Returns to default order

#### F. Sidebar Details

- ✅ Assignee with avatar
- ✅ Reporter with avatar
- ✅ Category badge (Frontend/Backend/etc.)
- ✅ Story points
- ✅ Created/Updated dates
- ✅ Tags (clickable chips)
- ✅ Watchers list with avatars

#### G. Mobile Floating Action Bar

1. **Resize browser to < 768px width**
   - ✅ Floating bar appears at bottom
   - ✅ Two buttons: "Start Progress" and "Mark Done"
   - ✅ Positioned above bottom navigation

---

## 🔍 Feature 3: Search & Filter Page

### Access
Click "Search" in top navbar or use the expanding search bar

### What to Test

#### A. Search Functionality

1. **Enter search term**: "authentication"
   - ✅ Results filter instantly
   - ✅ URL updates: `/search?q=authentication`

2. **Check keyword highlighting**
   - ✅ Matched words have **yellow background**
   - ✅ Highlighting in both title and description
   - ✅ Case-insensitive matching

3. **Try different searches**:
   - "OAuth" → Should find ANP-101
   - "Kanban" → Should find ANP-102
   - "CI/CD" → Should find ANP-103

#### B. Advanced Filters

**By Project**:
1. **Click project dropdown**
   - ✅ Shows "All Projects" + list of projects
   - ✅ Select "AgileNexus Platform"
   - ✅ Results filter immediately

**By Sprint**:
1. **Click sprint dropdown**
   - ✅ Shows active sprint + "Backlog" option
   - ✅ Select a sprint
   - ✅ Only sprint issues show

**By Member**:
1. **Select "Sarah Chen"**
   - ✅ Shows only issues assigned to Sarah
   - ✅ Filter badge count updates

**By Priority**:
1. **Click "High" radio button**
   - ✅ Shows only high-priority issues
   - ✅ Other priorities filtered out

**Filter Badge**:
- ✅ Shows count of active filters
- ✅ "Clear" button appears when filters active
- ✅ Click "Clear" → All filters reset

#### C. Sorting Options

**Dropdown sorts**:
1. **High Priority**
   - ✅ Red/High priority issues first

2. **Recently Updated**
   - ✅ Newest updates at top

3. **Oldest First**
   - ✅ Oldest issues first

4. **Story Points**
   - ✅ Highest points first

#### D. Mobile Filters

1. **Resize to mobile (< 768px)**
   - ✅ Filters sidebar hidden
   - ✅ "Filters" button appears with badge
   - ✅ Click → Filter panel slides in
   - ✅ Click X → Panel closes

#### E. Search Results

Each result card shows:
- ✅ Issue ID + badges
- ✅ Title (with highlighting)
- ✅ Description preview (with highlighting)
- ✅ Category, assignee, story points
- ✅ Last updated timestamp
- ✅ Hover effect (shadow + border color)

#### F. Empty State

1. **Search for "nonexistent"**
   - ✅ Shows "No results found" message
   - ✅ Helpful text about adjusting filters

---

## 👤 Feature 4: Team Member Profile Page

### Access
Click any user avatar from dashboard or sidebar

### What to Test

#### A. Profile Header

**Cover Image**:
- ✅ Full-width banner image
- ✅ Gradient overlay

**Avatar & Info**:
- ✅ Large avatar (overlaps cover)
- ✅ Name (large, bold)
- ✅ Username with @ symbol
- ✅ Email address
- ✅ Role/title
- ✅ Professional bio paragraph
- ✅ "Follow" button (placeholder)

#### B. Performance Stats (3 Cards)

**Story Points Completed**:
- ✅ Number displays (e.g., 156)
- ✅ Green check icon

**Velocity**:
- ✅ Number displays (e.g., 32)
- ✅ Trending up icon

**Current Workload**:
- ✅ Number displays (e.g., 21)
- ✅ Users icon

#### C. Content Tabs

**Assigned Tasks Tab**:
1. **Click "Assigned Tasks"**
   - ✅ Shows issues assigned to this user
   - ✅ Badge shows count
   - ✅ Issue cards display normally
   - ✅ Click card → Opens issue detail

**Reported Issues Tab**:
1. **Click "Reported Issues"**
   - ✅ Shows issues created by this user
   - ✅ Count badge updates

**Documentation Tab**:
1. **Click "Documentation"**
   - ✅ Shows documentation articles by author
   - ✅ Articles show title, content, tags

**Bookmarked Tab**:
1. **Click "Bookmarked"**
   - ✅ Shows issues user is watching
   - ✅ Count in badge

**Following Tab**:
1. **Click "Following"**
   - ✅ Shows list of followed team members
   - ✅ Each card shows:
     - Avatar
     - Name, role
     - Bio preview
   - ✅ Click card → Navigate to their profile

#### D. Empty States

**For users with no data**:
- ✅ Shows friendly "No items found" message

#### E. Responsive Layout

**Desktop**:
- ✅ Tabs horizontal with icons
- ✅ Wide content area

**Mobile**:
- ✅ Tabs scroll horizontally
- ✅ Stats stack vertically
- ✅ Cover image shorter

---

## 🧭 Feature 5: Global Functionality

### A. Sticky Top Navbar

1. **Scroll down any page**
   - ✅ Navbar stays at top (position: sticky)
   - ✅ Always accessible

**Logo & Branding**:
- ✅ "A" logo in blue circle
- ✅ "AgileNexus" text (hidden on mobile)

**Workspace Switcher**:
1. **Click workspace dropdown**
   - ✅ Shows 3 workspaces
   - ✅ Current workspace highlighted
   - ✅ Click to switch (UI updates)
   - ✅ Dropdown closes

**Desktop Navigation**:
- ✅ Dashboard link (active state)
- ✅ Board link
- ✅ Search link

### B. Expandable Global Search

**Animation Test**:
1. **Initial state**
   - ✅ Search icon visible
   - ✅ Input hidden/collapsed

2. **Click search icon**
   - ✅ Input expands smoothly (300ms transition)
   - ✅ Width increases to 256px
   - ✅ Placeholder appears

3. **Type search query**
   - ✅ Can type immediately

4. **Press Enter**
   - ✅ Navigates to search page with query
   - ✅ Results display

5. **Click outside (blur)**
   - ✅ If empty, collapses back
   - ✅ If has text, stays expanded

### C. Top Navbar Actions

**Create Button** (Desktop):
- ✅ Blue button with plus icon
- ✅ Hover effect

**Notifications**:
- ✅ Bell icon
- ✅ Red notification badge (unread count)

**Profile Avatar**:
- ✅ User avatar image
- ✅ Click → Navigate to profile

**Mobile Menu**:
1. **Resize to mobile**
   - ✅ Hamburger icon appears
   - ✅ Desktop nav links hidden

2. **Click hamburger**
   - ✅ Menu expands below
   - ✅ Shows all nav links
   - ✅ Active state highlighted

3. **Click X**
   - ✅ Menu collapses

### D. Bottom Navigation (Mobile Only)

1. **Resize window to < 768px**
   - ✅ Bottom nav bar appears
   - ✅ Fixed at bottom of screen
   - ✅ Above mobile safe area

**Four Icons**:
- ✅ Home (active on dashboard)
- ✅ Board
- ✅ Notifications
- ✅ Profile

**Active State**:
- ✅ Current page icon is blue
- ✅ Others are gray

**Click Navigation**:
1. **Click each icon**
   - ✅ Navigates to correct page
   - ✅ Icon highlights
   - ✅ Previous icon deselects

### E. Back to Top Button (Desktop Only)

1. **Scroll down 300px or more**
   - ✅ Button fades in (bottom-right)
   - ✅ Blue circle with arrow

2. **Click button**
   - ✅ Smooth scroll to top
   - ✅ Takes ~1 second

3. **Scroll back to top manually**
   - ✅ Button fades out

**Mobile Check**:
- ✅ Button NOT visible on mobile (< 1024px)

---

## 📱 Responsive Design Testing

### Desktop Layout (> 1024px)

**Container**:
- ✅ Max width 1200px
- ✅ Centered horizontally
- ✅ Padding on sides

**Two-Column Layout**:
- ✅ Dashboard: 70% main / 30% sidebar
- ✅ Issue detail: 66% main / 33% sidebar

**Back to Top**:
- ✅ Visible after scroll

### Tablet (768px - 1024px)

**Layout**:
- ✅ Slightly narrower columns
- ✅ Sidebar stacks on some pages

### Mobile (< 768px)

**Single Column**:
- ✅ All content full-width
- ✅ Sidebars hidden or below main content

**Bottom Navigation**:
- ✅ Fixed at bottom
- ✅ 4 icons visible

**Action Bars**:
- ✅ Floating action bar on issue detail
- ✅ Icon-only buttons

**Hamburger Menu**:
- ✅ Top-right corner
- ✅ Expandable menu

---

## 🎯 Success Criteria Validation

Go through this checklist to verify all requirements:

- [ ] ✅ Tab switching updates UI without full reload
- [ ] ✅ "Read More" expands with smooth CSS transitions
- [ ] ✅ Priority updates instantly (optimistic UI)
- [ ] ✅ Desktop layout centered at 1200px
- [ ] ✅ Mobile shows bottom navigation icons
- [ ] ✅ Global search provides instant results
- [ ] ✅ Keyword highlighting in search (yellow)
- [ ] ✅ Infinite scroll loads more activities
- [ ] ✅ Markdown renders correctly
- [ ] ✅ Priority system is mutually exclusive

---

## 🐛 Known Behaviors (Not Bugs!)

1. **Comments don't persist**: This is a frontend-only demo with no backend
2. **Search triggers on Enter**: Instant search happens on input change
3. **Optimistic updates**: Priority changes show immediately (by design)
4. **Mock data**: All data is hardcoded for demonstration

---

## 🎬 Demo Script (5-Minute Walkthrough)

Perfect for showcasing the application:

**Minute 1: Dashboard**
- Show tabs switching without reload
- Demonstrate infinite scroll
- Expand/collapse issue description

**Minute 2: Issue Detail**
- Open ANP-101
- Change priority (High → Medium → Low)
- Show instant UI updates
- Scroll to comments

**Minute 3: Search**
- Search for "authentication"
- Show keyword highlighting
- Apply filters
- Change sorting

**Minute 4: Profile**
- View Sarah Chen's profile
- Show performance stats
- Switch between tabs

**Minute 5: Responsive**
- Resize to mobile
- Show bottom navigation
- Test mobile layouts
- Demonstrate back-to-top

---

## 📊 Feature Coverage Summary

| Feature | Implementation | Status |
|---------|---------------|--------|
| Infinite scroll feed | Intersection Observer | ✅ |
| Tab navigation | React state | ✅ |
| Priority system | Optimistic UI | ✅ |
| Keyword highlighting | Regex replace | ✅ |
| Advanced filters | useMemo | ✅ |
| Markdown rendering | react-markdown | ✅ |
| Responsive design | Tailwind breakpoints | ✅ |
| Global search | Expandable input | ✅ |
| Comment threads | Nested structure | ✅ |
| Profile tabs | State switching | ✅ |

**Total Features**: 10/10 ✅

---

## 🎉 You're Ready to Demo!

All features are implemented and ready for testing. Enjoy exploring AgileNexus!
