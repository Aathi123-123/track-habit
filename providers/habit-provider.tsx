"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { HabitWithLogs, Habit, HabitLog } from "@/types";
import { format, eachDayOfInterval, subDays } from "date-fns";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/auth-provider";

interface HabitContextType {
  habits: HabitWithLogs[];
  addHabit: (habit: Omit<Habit, "id" | "created_at" | "user_id">) => void;
  deleteHabit: (id: string) => void;
  toggleCheckIn: (habitId: string, date?: string) => void;
  getWeeklyStats: () => { day: string; count: number; fullDate: string }[];
  getCompletionRate: () => number;
  resetData: () => void;
  syncStatus: "idle" | "syncing" | "synced" | "error";
  syncWithCloud: () => Promise<void>;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

const INITIAL_HABITS: HabitWithLogs[] = [
  {
    id: "1",
    user_id: "local",
    title: "Morning Meditation",
    description: "10 minutes of mindfulness",
    frequency: "daily",
    color: "#6366f1", // Indigo
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    streak: 0,
    logs: [],
  },
  {
    id: "2",
    user_id: "local",
    title: "Read 30 pages",
    frequency: "daily",
    color: "#10b981", // Emerald
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    streak: 0,
    logs: [],
  },
  {
    id: "3",
    user_id: "local",
    title: "Drink Water",
    description: "2 liters per day",
    frequency: "daily",
    color: "#3b82f6", // Blue
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    streak: 0,
    logs: [],
  },
];

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [habits, setHabits] = useState<HabitWithLogs[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "synced" | "error">("idle");

  // Fetch habits from Supabase
  const fetchFromSupabase = useCallback(async () => {
    if (!supabase || !user) return null;
    
    try {
      const { data: habitsData, error: habitsError } = await supabase
        .from("habits")
        .select("*")
        .eq("user_id", user.id);

      if (habitsError) throw habitsError;

      const { data: logsData, error: logsError } = await supabase
        .from("habit_logs")
        .select("*")
        .in("habit_id", habitsData?.map((h) => h.id) || []);

      if (logsError) throw logsError;

      const habitsWithLogs: HabitWithLogs[] = (habitsData || []).map((habit) => ({
        ...habit,
        logs: (logsData || []).filter((log) => log.habit_id === habit.id),
        streak: 0, // Will be calculated
      }));

      return habitsWithLogs;
    } catch (error) {
      console.error("Error fetching from Supabase:", error);
      return null;
    }
  }, [user]);

  // Sync habits to Supabase
  const syncWithCloud = useCallback(async () => {
    if (!supabase || !user) return;
    
    setSyncStatus("syncing");
    
    try {
      // Delete existing habits for this user
      await supabase.from("habit_logs").delete().eq("habit_id", habits.map(h => h.id).join(","));
      await supabase.from("habits").delete().eq("user_id", user.id);

      // Insert current habits
      for (const habit of habits) {
        const { data: insertedHabit, error: habitError } = await supabase
          .from("habits")
          .insert({
            id: habit.id,
            user_id: user.id,
            title: habit.title,
            description: habit.description,
            frequency: habit.frequency,
            color: habit.color,
            created_at: habit.created_at,
          })
          .select()
          .single();

        if (habitError) throw habitError;

        // Insert logs for this habit
        if (habit.logs.length > 0) {
          const logsToInsert = habit.logs.map((log) => ({
            id: log.id,
            habit_id: insertedHabit.id,
            date: log.date,
            status: log.status,
          }));

          const { error: logsError } = await supabase
            .from("habit_logs")
            .insert(logsToInsert);

          if (logsError) throw logsError;
        }
      }

      setSyncStatus("synced");
    } catch (error) {
      console.error("Sync error:", error);
      setSyncStatus("error");
    }
  }, [user, habits]);

  // Load from local storage or Supabase on mount
  useEffect(() => {
    const loadData = async () => {
      // Try to load from Supabase first if logged in
      if (user && supabase) {
        setSyncStatus("syncing");
        const cloudData = await fetchFromSupabase();
        if (cloudData && cloudData.length > 0) {
          setHabits(cloudData);
          setSyncStatus("synced");
          setIsLoaded(true);
          return;
        }
        setSyncStatus("idle");
      }

      // Fall back to local storage
      const saved = localStorage.getItem("habit-tracker-data");
      if (saved) {
        try {
          setHabits(JSON.parse(saved));
        } catch {
          setHabits(INITIAL_HABITS);
        }
      } else {
        setHabits(INITIAL_HABITS);
      }
      setIsLoaded(true);
    };

    loadData();
  }, [user, fetchFromSupabase]);

  // Save to local storage whenever habits change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("habit-tracker-data", JSON.stringify(habits));
    }
  }, [habits, isLoaded]);

  const addHabit = (newHabitData: Omit<Habit, "id" | "created_at" | "user_id">) => {
    const newHabit: HabitWithLogs = {
      ...newHabitData,
      id: crypto.randomUUID(),
      user_id: "local",
      created_at: new Date().toISOString(),
      streak: 0,
      logs: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const calculateStreak = (logs: HabitLog[]): number => {
    // Simple streak calculation: Count consecutive days ending yesterday or today
    // For a real app, this needs robust logic handling skipped days/frequency
    if (logs.length === 0) return 0;
    
    const sortedLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const today = format(new Date(), "yyyy-MM-dd");
    const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");
    
    // If not completed today or yesterday, streak is broken (0)
    // Actually, simpler logic for daily habits:
    // Check if latest is today or yesterday. If not, 0.
    // Then count backwards.
    
    const latestDate = sortedLogs[0].date;
    if (latestDate !== today && latestDate !== yesterday) {
        return 0;
    }

    let streak = 0;
    let checkDate = new Date(latestDate);
    
    for (const log of sortedLogs) {
        if (log.date === format(checkDate, "yyyy-MM-dd")) {
            streak++;
            checkDate = subDays(checkDate, 1);
        } else {
            break;
        }
    }
    
    return streak;
  };

  const toggleCheckIn = (habitId: string, checkDate: string = format(new Date(), "yyyy-MM-dd")) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === habitId) {
          const hasLog = habit.logs.find((log) => log.date === checkDate);
          let newLogs;
          
          if (hasLog) {
            newLogs = habit.logs.filter((log) => log.date !== checkDate);
          } else {
            newLogs = [
              ...habit.logs,
              {
                id: crypto.randomUUID(),
                habit_id: habit.id,
                date: checkDate,
                status: "completed" as const,
              },
            ];
          }

          return {
            ...habit,
            logs: newLogs,
            streak: calculateStreak(newLogs),
          };
        }
        return habit;
      })
    );
  };

  const getWeeklyStats = () => {
    const end = new Date();
    const start = subDays(end, 6); // Last 7 days
    const days = eachDayOfInterval({ start, end });

    return days.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const count = habits.reduce((acc, habit) => {
        return acc + (habit.logs.some((log) => log.date === dateStr) ? 1 : 0);
      }, 0);
      return {
        day: format(day, "EEE"), // Mon, Tue...
        fullDate: dateStr,
        count,
      };
    });
  };

  const getCompletionRate = () => {
    if (habits.length === 0) return 0;
    
    // Calculate for last 7 days
    const last7Days = getWeeklyStats();
    const totalPossible = habits.length * 7;
    const totalCompleted = last7Days.reduce((acc, day) => acc + day.count, 0);
    
    return Math.round((totalCompleted / totalPossible) * 100) || 0;
  };

  const resetData = () => {
    setHabits(INITIAL_HABITS);
    localStorage.removeItem("habit-tracker-data");
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        deleteHabit,
        toggleCheckIn,
        getWeeklyStats,
        getCompletionRate,
        resetData,
        syncStatus,
        syncWithCloud,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error("useHabits must be used within a HabitProvider");
  }
  return context;
}
