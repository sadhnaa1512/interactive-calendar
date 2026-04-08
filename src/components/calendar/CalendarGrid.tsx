import { useCallback, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  CalendarIcon,
  X,
} from "lucide-react";
import { format, isSameDay } from "date-fns";
import { getHolidayForDate } from "@/data/holidays";
import { useCalendarStore } from "@/store/calendar-store";
import type { DateRange } from "react-day-picker";

export function CalendarGrid() {
  const {
    currentMonth,
    selectedRange,
    setCurrentMonth,
    setSelectedRange,
    clearSelection,
  } = useCalendarStore();

  const handleSelect = useCallback(
    (range: DateRange | undefined) => {
      setSelectedRange(range);
    },
    [setSelectedRange]
  );

  const goToPrevMonth = useCallback(() => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  }, [currentMonth, setCurrentMonth]);

  const goToNextMonth = useCallback(() => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  }, [currentMonth, setCurrentMonth]);

  const goToToday = useCallback(() => {
    setCurrentMonth(new Date());
  }, [setCurrentMonth]);

  const selectionSummary = useMemo(() => {
    if (!selectedRange?.from) return null;
    const from = format(selectedRange.from, "MMM d");
    if (!selectedRange.to || isSameDay(selectedRange.from, selectedRange.to)) {
      return from;
    }
    const to = format(selectedRange.to, "MMM d, yyyy");
    return `${from} – ${to}`;
  }, [selectedRange]);

  const dayCount = useMemo(() => {
    if (!selectedRange?.from) return 0;
    if (!selectedRange.to || isSameDay(selectedRange.from, selectedRange.to))
      return 1;
    const diff =
      Math.round(
        (selectedRange.to.getTime() - selectedRange.from.getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;
    return diff;
  }, [selectedRange]);

  return (
    <div className="flex flex-col gap-4">
      {/* Navigation header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevMonth}
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNextMonth}
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <h2 className="heading-month text-foreground select-none">
          {format(currentMonth, "MMMM yyyy")}
        </h2>

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              onClick={goToToday}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Go to today"
            >
              <CalendarIcon className="h-4 w-4" />
            </TooltipTrigger>
            <TooltipContent>Today</TooltipContent>
          </Tooltip>
          {selectedRange?.from && (
            <Tooltip>
              <TooltipTrigger
                onClick={clearSelection}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                aria-label="Clear selection"
              >
                <X className="h-4 w-4" />
              </TooltipTrigger>
              <TooltipContent>Clear Selection</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Selection summary pill */}
      {selectionSummary && (
        <div className="flex items-center gap-2 rounded-lg bg-terracotta-light px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-body text-foreground">{selectionSummary}</span>
          {dayCount > 1 && (
            <Badge variant="secondary" className="ml-auto text-[10px]">
              {dayCount} days
            </Badge>
          )}
        </div>
      )}

      {/* Calendar grid */}
      <Calendar
        mode="range"
        selected={selectedRange}
        onSelect={handleSelect}
        month={currentMonth}
        onMonthChange={setCurrentMonth}
        showOutsideDays
        fixedWeeks
        hideNavigation
        className="calendar-grid w-full rounded-xl bg-card p-3 sm:p-4 shadow-xs border border-border"
        classNames={{
          root: "w-full",
          months: "w-full",
          month: "w-full",
          month_caption: "hidden",
          nav: "hidden",
          month_grid: "w-full border-collapse",
          weekdays: "flex w-full border-b border-border pb-2 mb-2",
          weekday:
            "flex-1 text-label text-dusty-taupe text-center",
          week: "flex w-full mt-1",
          day: "group/day relative flex-1 p-0.5",
          range_start:
            "rounded-l-lg bg-terracotta-light",
          range_middle: "rounded-none bg-terracotta-light",
          range_end:
            "rounded-r-lg bg-terracotta-light",
          today:
            "rounded-lg bg-golden-light text-foreground data-[selected=true]:rounded-none",
          outside: "text-muted-foreground/35",
        }}
        components={{
          DayButton: HolidayAwareDayButton,
        }}
      />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1">
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-golden" />
          <span className="text-xs text-muted-foreground">Today</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-holiday-red" />
          <span className="text-xs text-muted-foreground">Holiday</span>
        </div>
      </div>
    </div>
  );
}

type DayButtonComponentProps = {
  day: { date: Date };
  modifiers: Record<string, boolean>;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function HolidayAwareDayButton(allProps: DayButtonComponentProps) {
  const { day, modifiers, ...props } = allProps;
  const holiday = getHolidayForDate(day.date);

  const button = (
    <button
      {...props}
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      className="relative flex h-full w-full items-center justify-center rounded-lg text-sm sm:text-base font-medium transition-colors aspect-square cursor-pointer
        hover:bg-muted
        data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-primary/90 data-[range-start=true]:rounded-lg data-[range-start=true]:shadow-xs
        data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-primary/90 data-[range-end=true]:rounded-lg data-[range-end=true]:shadow-xs
        data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-transparent data-[range-middle=true]:text-foreground
        data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:shadow-xs
        disabled:pointer-events-none disabled:opacity-30
        focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-none"
    >
      <span>{day.date.getDate()}</span>
      {holiday && (
        <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-holiday-red" />
      )}
    </button>
  );

  if (holiday) {
    return (
      <Tooltip>
        <TooltipTrigger render={button} />
        <TooltipContent side="top">
          <span className="text-xs font-medium">🎉 {holiday.name}</span>
        </TooltipContent>
      </Tooltip>
    );
  }

  return button;
}
