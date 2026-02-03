"use client";

import { Check, MoreHorizontal } from "lucide-react";
import { HabitWithLogs } from "@/types";
import { cn } from "@/lib/utils";
import { format, isFuture, parseISO } from "date-fns";

interface HabitCardProps {
  habit: HabitWithLogs;
  onCheckIn: (habitId: string) => void;
  selectedDate?: Date;
}

export function HabitCard({ habit, onCheckIn, selectedDate = new Date() }: HabitCardProps) {
  const dateStr = format(selectedDate, "yyyy-MM-dd");
  const isCompleted = habit.logs.some(
    (log) => log.date === dateStr && log.status === "completed"
  );
  
  const isDateInFuture = isFuture(selectedDate);

  return (
    <div className="bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6 border border-border/50 flex items-center justify-between group animate-in fade-in duration-300">
      <div className="flex-1">
        <h3 className="font-semibold text-lg tracking-tight">{habit.title}</h3>
        {habit.description && (
          <p className="text-muted-foreground text-sm mt-1">{habit.description}</p>
        )}
        <div className="flex items-center gap-2 mt-4 text-xs font-medium text-muted-foreground">
          <div className="flex items-center gap-1.5 bg-secondary px-2 py-1 rounded-full">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: habit.color || 'var(--primary)' }} />
            <span>{habit.streak} day streak</span>
          </div>
          <span>•</span>
          <span className="capitalize">{habit.frequency}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => !isDateInFuture && onCheckIn(habit.id)}
          disabled={isDateInFuture}
          className={cn(
            "h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300",
            isCompleted
              ? "text-white scale-100 shadow-md"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80 scale-95",
             isDateInFuture && "opacity-50 cursor-not-allowed hover:bg-secondary"
          )}
          style={isCompleted ? { backgroundColor: habit.color || 'var(--primary)' } : {}}
          aria-label={isCompleted ? "Completed" : "Check in"}
        >
          <Check
            className={cn(
              "w-6 h-6 transition-all font-bold",
              isCompleted ? "opacity-100 scale-100 stroke-[3px]" : "opacity-0 scale-50"
            )}
          />
        </button>
      </div>
    </div>
  );
}
