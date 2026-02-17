# Bento Portfolio - Next.js 15

A modern portfolio website built with Next.js 15, React 19, and Tailwind CSS, featuring a bold brutalist design with black card shadows.

## 🚀 What's New

This project has been migrated from Vite + React to **Next.js 15** with the following improvements:

- ✅ **Next.js 15** with App Router
- ✅ **React 19** with latest features
- ✅ **Tailwind CSS 4** for styling
- ✅ **Frontend-only** - All features run entirely in the browser
- ✅ **Removed** Spotify and WakaTime API integrations (no backend needed)
- ✅ **GitHub Activity** - Fetches latest commits directly from GitHub API
- ✅ **Brutalist Design** - Bold black borders and offset shadows

## 📦 Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Build for Production

```bash
npm run build
npm start
```

## 🎨 Features

- **Responsive Design** - Works on all devices
- **Tab Navigation** - Work, About, Experience, Blogs
- **GitHub Integration** - Live commit status
- **Real-time Clock** - Current time display
- **Parallax Scrolling** - Smooth sidebar animations
- **Bold Card Design** - Black borders with offset shadows

## 📁 Project Structure

```
app/
├── components/       # React components
├── globals.css       # Global styles
├── layout.tsx        # Root layout
└── page.tsx          # Home page
```

## 🔧 Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Icons**: Font Awesome, Lucide React
- **Animation**: GSAP with ScrollTrigger

## 🎯 Customization

Update your information in:
- `app/components/Identity.tsx` - Name, title, location
- `app/components/WorkFeed.tsx` - Projects and work samples
- `app/components/Experience.tsx` - Work experience
- `app/components/Blogs.tsx` - Blog posts
- `app/components/About.tsx` - About section

## 📝 License

MIT License - feel free to use this template for your own portfolio!
