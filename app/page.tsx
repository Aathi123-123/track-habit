"use client";

import { HabitCard } from "@/components/habit-card";
import { CreateHabitModal } from "@/components/create-habit-modal";
import { useHabits } from "@/providers/habit-provider";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { format, addDays, subDays, isSameDay } from "date-fns";
import { cn } from "@/lib/utils";

export default function Home() {
  const { habits, toggleCheckIn } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const isToday = isSameDay(selectedDate, new Date());
  const displayDate = isToday ? "Today" : format(selectedDate, "EEEE, MMM do");
  
  const handleCheckIn = (habitId: string) => {
      toggleCheckIn(habitId, format(selectedDate, "yyyy-MM-dd"));
  };

  return (
    <div className="flex flex-col items-center">
      <header className="w-full max-w-2xl px-6 py-6 flex flex-col gap-4 sticky top-0 bg-background/80 backdrop-blur z-10 border-b border-border/40">
        <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Habits</h1>
            </div>
        </div>
        
        <div className="flex items-center justify-between bg-secondary/50 p-1 rounded-xl">
             <button 
                onClick={() => setSelectedDate(prev => subDays(prev, 1))}
                className="p-2 hover:bg-background rounded-lg text-muted-foreground hover:text-foreground transition-all"
             >
                 <ChevronLeft className="w-5 h-5" />
             </button>
             
             <div className="font-semibold text-sm w-32 text-center">
                 {displayDate}
             </div>
             
             <button 
                onClick={() => setSelectedDate(prev => addDays(prev, 1))}
                disabled={isToday}
                className={cn(
                    "p-2 rounded-lg transition-all",
                    isToday 
                        ? "text-muted-foreground/30 cursor-not-allowed" 
                        : "hover:bg-background text-muted-foreground hover:text-foreground"
                )}
             >
                 <ChevronRight className="w-5 h-5" />
             </button>
        </div>
      </header>

      <main className="w-full max-w-2xl px-6 pb-4 space-y-4 mt-6">
        {habits.length === 0 ? (
          <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Plus className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">No habits yet</h3>
            <p className="text-muted-foreground mt-2 max-w-xs mx-auto">
                Start building your best self. Create your first habit today.
            </p>
          </div>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onCheckIn={handleCheckIn}
              selectedDate={selectedDate}
            />
          ))
        )}

        <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 border-2 border-dashed border-muted-foreground/20 rounded-2xl flex items-center justify-center gap-2 text-muted-foreground hover:bg-secondary/50 hover:text-foreground hover:border-muted-foreground/40 transition-all group mt-8"
        >
          <div className="bg-secondary group-hover:bg-background p-1 rounded transition-colors">
            <Plus className="w-5 h-5" />
          </div>
          <span className="font-medium">Create new habit</span>
        </button>
      </main>

      <CreateHabitModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
