import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Habit = {
  id: string;
  name: string;
  streak: number;
  completedDates: string[]; // ISO date strings YYYY-MM-DD
  notes: Record<string, string>;
  icon: string;
  color: string;
  frequency: string;
};

interface HabitState {
  habits: Habit[];
  addHabit: (
    habit: Omit<Habit, "id" | "streak" | "completedDates" | "notes">
  ) => void;
  toggleHabit: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;
  addNote: (id: string, date: string, note: string) => void;
  getHabit: (id: string) => Habit | undefined;
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      // start with empty habits by default
      habits: [],
      addHabit: (habit) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...habit,
              id: Date.now().toString(),
              streak: 0,
              completedDates: [],
              notes: {},
            },
          ],
        })),
      toggleHabit: (id, date) =>
        set((state) => {
          const habits = state.habits.map((h) => {
            if (h.id !== id) return h;

            const isCompleted = h.completedDates.includes(date);
            const newCompletedDates = isCompleted
              ? h.completedDates.filter((d) => d !== date)
              : [...h.completedDates, date];

            const streak = calculateStreak(newCompletedDates);

            return {
              ...h,
              completedDates: newCompletedDates,
              streak,
            };
          });

          return { habits };
        }),
      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
        })),
      addNote: (id, date, note) =>
        set((state) => ({
          habits: state.habits.map((h) => {
            if (h.id !== id) return h;
            const newNotes = { ...h.notes };
            if (note.trim() === "") {
              delete newNotes[date];
            } else {
              newNotes[date] = note;
            }
            return { ...h, notes: newNotes };
          }),
        })),
      getHabit: (id) => get().habits.find((h) => h.id === id),
    }),
    {
      // bump key to avoid loading previous demo/persistent state
      name: "habit-storage-v2",
    }
  )
);

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const sortedDates = [...dates].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  // Start from the most recent completion; if it's not today or yesterday, streak is 0
  const lastDateStr = sortedDates[0];
  if (lastDateStr !== today && lastDateStr !== yesterday) return 0;

  let streak = 0;
  for (let i = 0; i < sortedDates.length; i++) {
    if (i === 0) {
      streak = 1;
      continue;
    }

    const prev = new Date(sortedDates[i - 1]);
    const cur = new Date(sortedDates[i]);
    const diffDays = Math.round(
      (prev.getTime() - cur.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) streak++;
    else break;
  }

  return streak;
}

// Utility to clear persisted store (useful during development). Opens by reloading the page after clearing.
export function resetHabitsStorage() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem("habit-storage-v2");
      window.localStorage.removeItem("habit-storage");
      window.location.reload();
    }
  } catch (e) {
    // ignore
  }
}
