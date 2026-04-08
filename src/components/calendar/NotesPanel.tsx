import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { StickyNote, Trash2, Plus, CalendarDays } from "lucide-react";
import { useCalendarStore } from "@/store/calendar-store";
import type { CalendarNote } from "@/store/calendar-store";

export function NotesPanel() {
  const { selectedRange, notes, addNote, deleteNote } = useCalendarStore();
  const [noteText, setNoteText] = useState("");

  const handleAddNote = useCallback(() => {
    if (!noteText.trim() || !selectedRange?.from) return;
    addNote(noteText.trim());
    setNoteText("");
  }, [noteText, selectedRange, addNote]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleAddNote();
      }
    },
    [handleAddNote]
  );

  const hasSelection = !!selectedRange?.from;

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-card border border-border p-4 sm:p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center gap-2">
        <StickyNote className="h-4 w-4 text-primary" />
        <h3 className="heading-section text-foreground">Notes</h3>
        {notes.length > 0 && (
          <Badge variant="secondary" className="ml-auto">
            {notes.length}
          </Badge>
        )}
      </div>

      <Separator />

      {/* Note input */}
      {hasSelection ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            <span className="font-medium">
              {format(selectedRange.from!, "MMM d")}
              {selectedRange.to &&
              !isSameDayCheck(selectedRange.from!, selectedRange.to)
                ? ` – ${format(selectedRange.to, "MMM d, yyyy")}`
                : `, ${format(selectedRange.from!, "yyyy")}`}
            </span>
          </div>
          <Textarea
            placeholder="Write a note..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={3}
            className="resize-none bg-muted/40 border-border text-sm placeholder:text-muted-foreground/60"
          />
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground">
              Press{" "}
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 text-[10px] font-mono">
                Ctrl+Enter
              </kbd>{" "}
              to save
            </span>
            <Button
              onClick={handleAddNote}
              disabled={!noteText.trim()}
              size="sm"
              className="gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Note
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <CalendarDays className="h-6 w-6 text-muted-foreground/50" />
          </div>
          <p className="text-sm text-muted-foreground">
            Select a date range to add notes
          </p>
        </div>
      )}

      {/* Notes list */}
      {notes.length > 0 && (
        <>
          <Separator />
          <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin">
            <AnimatePresence initial={false}>
              {notes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={deleteNote} />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}

function NoteCard({
  note,
  onDelete,
}: {
  note: CalendarNote;
  onDelete: (id: string) => void;
}) {
  const rangeStart = new Date(note.rangeStart);
  const rangeEnd = new Date(note.rangeEnd);
  const isSingle = isSameDayCheck(rangeStart, rangeEnd);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group relative rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/60"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span className="text-[11px] font-medium text-muted-foreground truncate">
              {isSingle
                ? format(rangeStart, "MMM d, yyyy")
                : `${format(rangeStart, "MMM d")} – ${format(rangeEnd, "MMM d, yyyy")}`}
            </span>
          </div>
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words pl-3">
            {note.content}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(note.id)}
          className="h-7 w-7 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
          aria-label="Delete note"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}

function isSameDayCheck(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
