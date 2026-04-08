import { useRef, useCallback } from "react";
import { HeroPanel } from "./HeroPanel";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";
import { useCalendarStore } from "@/store/calendar-store";

export function WallCalendar() {
  const currentMonth = useCalendarStore((s) => s.currentMonth);
  const directionRef = useRef(1);
  const prevMonthRef = useRef(currentMonth.getTime());

  // Track direction of month navigation
  const getDirection = useCallback(() => {
    const currentTime = currentMonth.getTime();
    const prevTime = prevMonthRef.current;
    if (currentTime !== prevTime) {
      directionRef.current = currentTime > prevTime ? 1 : -1;
      prevMonthRef.current = currentTime;
    }
    return directionRef.current;
  }, [currentMonth]);

  const direction = getDirection();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-2 lg:pt-6 lg:pb-10">
      {/* Wall calendar frame */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl ring-1 ring-black/5 dark:ring-white/5">
        {/* Spiral binding detail */}
        <div className="hidden lg:flex items-center justify-center gap-10 bg-muted/50 py-1.5 border-b border-border">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-sand dark:bg-pale-oak ring-1 ring-border"
            />
          ))}
        </div>

        {/* Main layout: hero + calendar */}
        <div className="flex flex-col lg:flex-row">
          {/* Hero image */}
          <HeroPanel currentMonth={currentMonth} direction={direction} />

          {/* Calendar + Notes column */}
          <div className="flex flex-1 flex-col gap-5 p-4 sm:p-5 lg:p-6">
            <CalendarGrid />
            <NotesPanel />
          </div>
        </div>
      </div>

      {/* Footer credits */}
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Built with React, shadcn/ui & Tailwind CSS •{" "}
        <span className="font-medium">Interactive Wall Calendar</span>
      </p>
    </div>
  );
}
