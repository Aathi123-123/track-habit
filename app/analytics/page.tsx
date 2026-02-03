"use client";

import { WeeklyProgress } from "@/components/charts/WeeklyProgress";
import { useHabits } from "@/providers/habit-provider";

export default function AnalyticsPage() {
  const { getWeeklyStats, getCompletionRate, habits } = useHabits();

  const weeklyData = getWeeklyStats().map(stat => ({
    name: stat.day,
    total: stat.count,
    fullDate: stat.fullDate
  }));

  const completionRate = getCompletionRate();
  
  // Calculate best streak (max streak of any habit)
  const bestStreak = habits.reduce((max, habit) => Math.max(max, habit.streak), 0);
  
  // Calculate total completions (sum of all streaks? no, sum of all logs)
  const totalCheckins = habits.reduce((acc, habit) => acc + habit.logs.length, 0);

  return (
    <div className="flex flex-col items-center">
      <header className="w-full max-w-2xl px-6 py-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur z-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track your progress over time.
          </p>
        </div>
      </header>

      <main className="w-full max-w-2xl px-6 space-y-6">
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Weekly Completion</h2>
          <WeeklyProgress data={weeklyData} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="text-sm text-muted-foreground font-medium">Completion Rate</div>
            <div className="text-3xl font-bold mt-2">{completionRate}%</div>
            <div className="text-xs text-muted-foreground mt-1">Last 7 Days</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
             <div className="text-sm text-muted-foreground font-medium">Best Streak</div>
            <div className="text-3xl font-bold mt-2">{bestStreak} Days</div>
            <div className="text-xs text-muted-foreground mt-1">Keep it up!</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm col-span-2">
             <div className="text-sm text-muted-foreground font-medium">Total Check-ins</div>
            <div className="text-3xl font-bold mt-2">{totalCheckins}</div>
            <div className="text-xs text-muted-foreground mt-1">Lifetime</div>
          </div>
        </div>
      </main>
    </div>
  );
}
