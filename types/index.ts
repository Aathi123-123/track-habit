export interface Habit {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'custom';
  color: string;
  created_at: string;
}

export interface HabitLog {
  id: string;
  habit_id: string;
  date: string; // ISO date string YYYY-MM-DD
  status: 'completed' | 'skipped' | 'failed';
  notes?: string;
}

export interface HabitWithLogs extends Habit {
  logs: HabitLog[];
  streak: number;
}
