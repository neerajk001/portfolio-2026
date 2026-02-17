# Migration from Vite + React to Next.js 15

## ✅ Successfully Migrated

### Framework
- ✅ **Vite** → **Next.js 15** (App Router)
- ✅ **React 19** maintained
- ✅ **Tailwind CSS** v3 (stable with Next.js)
- ✅ **TypeScript** configuration updated for Next.js

### Components Migrated
All components have been moved to `app/components/`:
- ✅ `Identity.tsx` - Left sidebar with name, social links
- ✅ `DocsSystem.tsx` - Right sidebar with status widgets  
- ✅ `Navbar.tsx` - Tab navigation
- ✅ `WorkFeed.tsx` - Project cards with bento grid
- ✅ `About.tsx` - About section
- ✅ `Experience.tsx` - Work experience timeline
- ✅ `Blogs.tsx` - Blog posts listing
- ✅ `GithubStatus.tsx` - GitHub activity (client-side fetch)
- ✅ `GithubStatusCompact.tsx` - Compact GitHub widget
- ✅ `TimeDateStatus.tsx` - Real-time clock
- ✅ `Visuals.tsx` - Canvas animation

### Removed Features
- ❌ **Spotify Integration** - Removed (required backend API)
- ❌ **WakaTime/Coding Time** - Removed (required backend API)
- ❌ **Backend Server** (Express) - Not needed anymore
- ❌ All backend API dependencies removed

### Design System Preserved
- ✅ Black card shadows (4px default, 6px on hover)
- ✅ Bold black borders (2px)
- ✅ UI utility classes (`ui-card`, `ui-button`, etc.)
- ✅ Yellow background tag for tagline
- ✅ Gray-50 background
- ✅ All hover effects and transitions

## 🚀 Running the Project

### Development
```bash
pnpm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
pnpm run build
pnpm start
```

## 📁 New Structure

```
app/
├── components/          # All React components
│   ├── Identity.tsx
│   ├── DocsSystem.tsx
│   ├── Navbar.tsx
│   ├── WorkFeed.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Blogs.tsx
│   ├── GithubStatus.tsx
│   ├── GithubStatusCompact.tsx
│   ├── TimeDateStatus.tsx
│   └── Visuals.tsx
├── globals.css          # Global styles with UI system
├── layout.tsx           # Root layout
└── page.tsx             # Home page (main app logic)
```

## 🔄 What Changed

### Before (Vite)
- Entry: `src/main.tsx`
- Routing: None (SPA)
- Styling: `src/index.css` with `@import "tailwindcss"`
- API: Backend server for Spotify/WakaTime

### After (Next.js)
- Entry: `app/layout.tsx` + `app/page.tsx`
- Routing: App Router (ready for multi-page)
- Styling: `app/globals.css` with `@tailwind` directives
- API: Direct fetch to public APIs (GitHub only)

## 🎯 GitHub Integration

The GitHub status widget fetches directly from:
```
https://api.github.com/users/neerajk001/events/public
```

No authentication required for public events. Change the username in:
- `app/components/GithubStatus.tsx`
- `app/components/GithubStatusCompact.tsx`

## 🧹 Cleanup (Optional)

You can safely delete these old files:
- `src/` directory
- `backend/` directory
- `index.html` (Vite entry)
- `vite.config.ts`
- `tsconfig.app.json`
- `tsconfig.node.json`

## ⚠️ Notes

- All components using hooks are marked with `'use client'`
- GSAP parallax scrolling preserved
- Mobile-responsive design maintained
- All UI styles and animations preserved
