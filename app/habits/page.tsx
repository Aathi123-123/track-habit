"use client";

import { useHabits } from "@/providers/habit-provider";
import { Plus, Trash2 } from "lucide-react";
import { CreateHabitModal } from "@/components/create-habit-modal";
import { useState } from "react";

export default function HabitsPage() {
  const { habits, deleteHabit } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <header className="w-full max-w-2xl px-6 py-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur z-10">
         <h1 className="text-3xl font-bold tracking-tight">Manage Habits</h1>
         <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm"
            aria-label="Add habit"
         >
            <Plus className="w-6 h-6" />
         </button>
      </header>

      <main className="w-full max-w-2xl px-6 pb-4 space-y-4">
        {habits.length === 0 ? (
           <div className="text-center py-20 text-muted-foreground">
             <p>No habits to manage.</p>
           </div>
        ) : (
            habits.map((habit) => (
                <div key={habit.id} className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: habit.color }} />
                        <div>
                            <h3 className="font-semibold">{habit.title}</h3>
                            <div className="text-xs text-muted-foreground capitalize">
                                {habit.frequency} • {habit.streak} day streak
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={() => {
                            if (window.confirm("Are you sure you want to delete this habit?")) {
                                deleteHabit(habit.id);
                            }
                        }}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Delete habit"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            ))
        )}
      </main>

      <CreateHabitModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
