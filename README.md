# 🗓️ Interactive Wall Calendar

A polished, interactive React calendar component with a **physical wall calendar aesthetic**. Built with React, shadcn/ui, Tailwind CSS v4, and Framer Motion.

![Wall Calendar](https://images.pexels.com/photos/1320674/pexels-photo-1320674.jpeg?auto=compress&cs=tinysrgb&w=400)

## ✨ Features

### Core
- **Wall Calendar Design** — Prominent hero image for each month with elegant serif typography (Playfair Display)
- **Date Range Selection** — Click start and end dates with clear visual states (start, end, in-between)
- **Integrated Notes** — Attach notes to selected date ranges with full CRUD via localStorage
- **Fully Responsive** — Side-by-side layout on desktop, graceful vertical stacking on mobile

### Creative Extras
- **🎞️ Page Flip Animations** — Smooth month transitions powered by Framer Motion
- **🌙 Dark/Light Theme** — Toggle with animated icon swap, warm earthy palettes for both modes
- **🎉 Holiday Markers** — US holidays shown as colored dots with hover tooltips
- **📅 Today Indicator** — Golden highlight for the current date
- **💾 Data Persistence** — Notes saved to localStorage automatically
- **🎨 12 Seasonal Images** — Each month features a curated nature photograph

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Components | shadcn/ui (Calendar, Card, Button, Textarea, etc.) |
| Styling | Tailwind CSS v4 with custom design tokens |
| State | Zustand with persist middleware |
| Animations | Framer Motion |
| Icons | Lucide React |
| Dates | date-fns |

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd calender

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── calendar/
│   │   ├── WallCalendar.tsx    # Main composition component
│   │   ├── HeroPanel.tsx       # Seasonal hero image with month overlay
│   │   ├── CalendarGrid.tsx    # Date grid with range selection
│   │   ├── NotesPanel.tsx      # Notes CRUD interface
│   │   └── ThemeToggle.tsx     # Dark/light mode switch
│   ├── theme-provider.tsx      # Theme context (from shadcn)
│   └── ui/                     # shadcn components
├── data/
│   ├── month-images.ts         # 12 curated seasonal photographs
│   └── holidays.ts             # US holiday definitions
├── store/
│   └── calendar-store.ts       # Zustand store with localStorage persistence
├── lib/
│   └── utils.ts                # Utility functions
├── App.tsx
├── main.tsx
└── index.css                   # Tailwind theme with warm earthy palette
```

## 🎨 Design Decisions

- **Playfair Display + Source Sans 3** — Editorial serif/sans-serif pairing for a classic calendar feel
- **Warm earthy palette** — Terracotta (#C2714F), golden earth (#996515), linen (#EDEAE0) create a cozy, physical calendar vibe
- **Framer Motion animations** — Page-flip transitions between months make navigation feel tactile
- **shadcn Calendar** — Used the built-in `react-day-picker` integration with custom day rendering for holidays
- **Zustand + persist** — Minimal state management with automatic localStorage sync for notes

## 📝 License

MIT
