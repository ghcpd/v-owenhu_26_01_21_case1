# 🚀 AgileNexus Installation & Startup Guide

## Quick Start (Recommended for Windows)

### Method 1: One-Click Startup (Easiest!)

1. **Navigate to the project folder**:
   ```
   d:\Bug Bash\UI\case_26_01_21\Claude-Sonnet-4.5\v-owenhu_26_01_21_case1
   ```

2. **Double-click `start.bat`**
   - This will automatically:
     - ✅ Install all dependencies via pnpm
     - ✅ Start the development server
     - ✅ Open your default browser at http://localhost:5173

3. **Wait for the application to load**
   - First time setup takes ~2-3 minutes (dependency installation)
   - Subsequent starts take ~5-10 seconds

4. **Start exploring!**
   - Dashboard will load automatically
   - Click around to test all features

---

## Prerequisites

Before running the application, ensure you have:

### Required Software

1. **Node.js (v18 or higher)**
   - Download: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     ```
   - Should show: `v18.0.0` or higher

2. **pnpm Package Manager**
   - Install globally:
     ```bash
     npm install -g pnpm
     ```
   - Verify installation:
     ```bash
     pnpm --version
     ```
   - Should show: `8.0.0` or higher

---

## Manual Installation Steps

If `start.bat` doesn't work or you prefer manual setup:

### Step 1: Open Terminal

**Windows (PowerShell or Command Prompt)**:
```bash
cd "d:\Bug Bash\UI\case_26_01_21\Claude-Sonnet-4.5\v-owenhu_26_01_21_case1"
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This will install all required packages:
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Router
- Lucide Icons
- React Markdown
- And more...

**Expected output**:
```
Progress: resolved X, reused Y, downloaded Z, added A
Done in Xs
```

### Step 3: Start Development Server

```bash
pnpm dev
```

**Expected output**:
```
VITE v5.1.0  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

### Step 4: Open Browser

Navigate to:
```
http://localhost:5173
```

---

## Verification Checklist

After the application starts, verify these features:

### ✅ Dashboard Page (`/`)
- [ ] Page loads without errors
- [ ] Three tabs visible: Team Updates, My Tasks, Mentions
- [ ] Activity feed shows at least 5 items
- [ ] Sprint progress widget visible on right sidebar
- [ ] Scroll to bottom → More items load automatically

### ✅ Issue Detail Page (click any issue)
- [ ] Issue title and description display
- [ ] Three priority buttons: High, Medium, Low
- [ ] Click priority button → Highlights, others deselect
- [ ] "Assign to Me" button works
- [ ] Comments section visible
- [ ] Markdown renders correctly

### ✅ Search Page (click "Search" in navbar)
- [ ] Search bar at top
- [ ] Filter sidebar on left (desktop)
- [ ] Enter search term → Results filter
- [ ] Keywords highlighted in yellow
- [ ] Sorting dropdown works

### ✅ Member Profile (click any user avatar)
- [ ] Cover image displays
- [ ] Performance stats show: Story Points, Velocity, Workload
- [ ] Tabs work: Assigned Tasks, Reported, Documentation, etc.
- [ ] Click tab → Content updates

### ✅ Responsive Design
- [ ] Desktop (> 1024px): Two-column layout
- [ ] Mobile (< 768px): Single column, bottom navigation
- [ ] Resize window → Layout adapts smoothly

### ✅ Navigation
- [ ] Top navbar sticky on scroll
- [ ] Search bar expands on focus
- [ ] Workspace switcher dropdown works
- [ ] Mobile: Bottom nav with 4 icons
- [ ] Desktop: "Back to Top" button appears after scrolling

---

## Common Issues & Solutions

### Issue 1: `pnpm: command not found`

**Solution**: Install pnpm globally
```bash
npm install -g pnpm
```

### Issue 2: Port 5173 already in use

**Solution**: Kill the process or use a different port
```bash
# Find and kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or change port in vite.config.ts
```

### Issue 3: Module not found errors

**Solution**: Clear cache and reinstall
```bash
pnpm store prune
rm -rf node_modules
pnpm install
```

### Issue 4: TypeScript errors

**Solution**: Ensure TypeScript is installed
```bash
pnpm add -D typescript
```

### Issue 5: Blank white page

**Solution**: Check browser console for errors
- Press F12
- Look for red errors in Console tab
- Common fix: Clear browser cache and reload

---

## Development Commands

### Start Development Server
```bash
pnpm dev
```
Starts Vite dev server with hot module replacement (HMR)

### Build for Production
```bash
pnpm build
```
Compiles TypeScript and creates optimized production build in `dist/`

### Preview Production Build
```bash
pnpm preview
```
Serves the production build locally for testing

### Lint Code
```bash
pnpm lint
```
Runs ESLint to check code quality

---

## Browser Compatibility

AgileNexus works best on:

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

**Note**: Internet Explorer is NOT supported

---

## Environment Variables (Optional)

Create a `.env` file in the project root for custom configuration:

```env
# API Configuration (for future backend integration)
VITE_API_URL=http://localhost:3000

# Feature Flags
VITE_ENABLE_ANALYTICS=false
```

---

## Folder Structure Quick Reference

```
v-owenhu_26_01_21_case1/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Route pages
│   ├── store/          # State management
│   ├── data/           # Mock data
│   ├── types/          # TypeScript definitions
│   └── lib/            # Utilities
├── public/             # Static assets
├── start.bat           # Windows startup script
├── package.json        # Dependencies
└── README.md          # Documentation
```

---

## Next Steps After Installation

1. **Explore the Dashboard**
   - Click through the tabs
   - Test infinite scroll
   - Expand issue cards

2. **Test Issue Management**
   - Open an issue detail page
   - Change priority (High/Medium/Low)
   - Add a comment
   - Assign to yourself

3. **Try Search**
   - Search for "authentication"
   - Apply filters (By Sprint, By Member)
   - Change sorting

4. **View Team Profiles**
   - Click on a user avatar
   - Browse their assigned tasks
   - Check performance stats

5. **Test Responsive Design**
   - Resize browser to mobile size (< 768px)
   - Check bottom navigation
   - Verify mobile-optimized layouts

---

## Getting Help

### Documentation
- **README.md** - Project overview and features
- **PROJECT_SUMMARY.md** - Technical implementation details
- **This file** - Installation guide

### Code Examples
All components include inline comments explaining complex logic:
- Optimistic UI updates in `issueStore.ts`
- Infinite scroll in `Dashboard.tsx`
- Keyword highlighting in `utils.ts`

### Developer Tools
- React DevTools: https://react.dev/learn/react-developer-tools
- Browser Console (F12) for debugging

---

## Performance Tips

### Faster Development
1. Use `pnpm` instead of `npm` (5-10x faster)
2. Keep dev server running (no need to restart)
3. Hot Module Replacement (HMR) updates instantly

### Optimize Build
```bash
pnpm build
# Output: optimized, minified production bundle
```

---

## Success! 🎉

If you see the AgileNexus dashboard with activity feed and no errors:

**✅ Installation Complete!**

You can now:
- Browse issues and sprints
- Test all interactive features
- Explore responsive layouts
- Review the codebase
- Start building new features

---

## Quick Troubleshooting

**Application won't start?**
1. Check Node.js version: `node --version` (need 18+)
2. Install pnpm: `npm install -g pnpm`
3. Clear cache: `pnpm store prune`
4. Reinstall: `pnpm install`

**Still having issues?**
- Check `package.json` exists
- Verify all files in `src/` folder
- Look for typos in configuration files

---

## Ready to Code! 💻

The application is now running and ready for development.

**Happy coding with AgileNexus!** 🚀
