"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useHabits } from "@/providers/habit-provider";

interface CreateHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateHabitModal({ isOpen, onClose }: CreateHabitModalProps) {
  const { addHabit } = useHabits();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [color, setColor] = useState("#6366f1");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addHabit({
      title,
      description,
      frequency,
      color,
      // Default to nightly streak logic etc which is handled in provider
    });
    
    // Reset and close
    setTitle("");
    setDescription("");
    onClose();
  };

  const colors = [
    "#ef4444", // Red
    "#f97316", // Orange
    "#f59e0b", // Amber
    "#10b981", // Emerald
    "#06b6d4", // Cyan
    "#3b82f6", // Blue
    "#6366f1", // Indigo
    "#a855f7", // Purple
    "#ec4899", // Pink
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-background w-full max-w-md rounded-3xl p-6 shadow-xl border border-border animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">New Habit</h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Title</label>
            <input
              type="text"
              placeholder="e.g. Read Physics"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background rounded-xl px-4 py-3 outline-none transition-all"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Description (Optional)</label>
            <input
              type="text"
              placeholder="e.g. 2 chapter, every night"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background rounded-xl px-4 py-3 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Frequency</label>
                <div className="flex p-1 bg-secondary rounded-xl">
                    <button
                        type="button"
                        onClick={() => setFrequency("daily")}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${frequency === "daily" ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                    >
                        Daily
                    </button>
                    <button
                        type="button"
                        onClick={() => setFrequency("weekly")}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${frequency === "weekly" ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                    >
                        Weekly
                    </button>
                </div>
             </div>
             
             <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Color</label>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {colors.map(c => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setColor(c)}
                            className={`w-8 h-8 rounded-full border-2 flex-shrink-0 transition-transform ${color === c ? "border-foreground scale-110" : "border-transparent hover:scale-105"}`}
                            style={{ backgroundColor: c }}
                        />
                    ))}
                </div>
             </div>
          </div>

          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            Create Habit
          </button>
        </form>
      </div>
    </div>
  );
}
