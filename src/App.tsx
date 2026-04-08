import { WallCalendar } from "@/components/calendar/WallCalendar";
import { ThemeToggle } from "@/components/calendar/ThemeToggle";

export default function App() {
  return (
    <div className="relative min-h-svh bg-background">
      {/* Theme toggle */}
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>

      {/* Main content */}
      <main className="flex min-h-svh items-start justify-center pt-4 lg:pt-8">
        <WallCalendar />
      </main>
    </div>
  );
}
