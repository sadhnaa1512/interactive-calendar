import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DateRange } from "react-day-picker";

export type CalendarNote = {
  id: string;
  content: string;
  rangeStart: string; // ISO date string
  rangeEnd: string;   // ISO date string
  createdAt: string;  // ISO date string
};

type CalendarState = {
  currentMonth: Date;
  selectedRange: DateRange | undefined;
  notes: CalendarNote[];
  setCurrentMonth: (date: Date) => void;
  setSelectedRange: (range: DateRange | undefined) => void;
  addNote: (content: string) => void;
  deleteNote: (id: string) => void;
  clearSelection: () => void;
};

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set, get) => ({
      currentMonth: new Date(),
      selectedRange: undefined,
      notes: [],

      setCurrentMonth: (date: Date) => set({ currentMonth: date }),

      setSelectedRange: (range: DateRange | undefined) =>
        set({ selectedRange: range }),

      addNote: (content: string) => {
        const { selectedRange } = get();
        if (!selectedRange?.from) return;

        const note: CalendarNote = {
          id: crypto.randomUUID(),
          content,
          rangeStart: selectedRange.from.toISOString(),
          rangeEnd: (selectedRange.to ?? selectedRange.from).toISOString(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({ notes: [note, ...state.notes] }));
      },

      deleteNote: (id: string) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),

      clearSelection: () => set({ selectedRange: undefined }),
    }),
    {
      name: "wall-calendar-storage",
      partialize: (state) => ({
        notes: state.notes,
      }),
    }
  )
);
