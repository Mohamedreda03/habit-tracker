"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Check,
  Flame,
  Plus,
  Book,
  Dumbbell,
  Droplets,
  Code,
  Music,
  Moon,
  Sun,
  Briefcase,
  ArrowRight,
  MoreHorizontal,
  Trash2,
  StickyNote,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  Grid3X3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useHabitStore } from "@/lib/store";
import { ModeToggle } from "@/components/mode-toggle";

const ICONS = [
  { name: "Book", icon: Book },
  { name: "Dumbbell", icon: Dumbbell },
  { name: "Droplets", icon: Droplets },
  { name: "Code", icon: Code },
  { name: "Music", icon: Music },
  { name: "Moon", icon: Moon },
  { name: "Sun", icon: Sun },
  { name: "Briefcase", icon: Briefcase },
];

const COLORS = [
  { name: "orange", value: "bg-orange-500" },
  { name: "green", value: "bg-emerald-500" },
  { name: "blue", value: "bg-blue-500" },
  { name: "red", value: "bg-rose-500" },
];

export default function Home() {
  const { habits, addHabit, toggleHabit, deleteHabit, addNote } =
    useHabitStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [isDayViewOpen, setIsDayViewOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [noteContent, setNoteContent] = useState("");
  const [newHabit, setNewHabit] = useState({
    name: "",
    icon: "Book",
    color: "orange",
    frequency: "daily",
  });

  // Hydration fix for persist
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Helper to format date as YYYY-MM-DD in local time
  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const today = formatDate(new Date());

  const handleCreateHabit = () => {
    if (!newHabit.name) return;

    addHabit({
      name: newHabit.name,
      icon: newHabit.icon,
      color: newHabit.color,
      frequency: newHabit.frequency,
    });

    setNewHabit({
      name: "",
      icon: "Book",
      color: "orange",
      frequency: "daily",
    });
    setIsDialogOpen(false);
  };

  const handleOpenNoteDialog = (habitId: string) => {
    const habit = habits.find((h) => h.id === habitId);
    if (habit) {
      setSelectedHabitId(habitId);
      setNoteContent(habit.notes?.[today] || "");
      setIsNoteDialogOpen(true);
    }
  };

  const handleSaveNote = () => {
    if (selectedHabitId) {
      addNote(selectedHabitId, today, noteContent);
      setIsNoteDialogOpen(false);
      setSelectedHabitId(null);
      setNoteContent("");
    }
  };

  const selectedDateStr = formatDate(selectedDate);

  const getHabitsForDate = (dateStr: string) => {
    const completed = habits.filter((h) => h.completedDates.includes(dateStr));
    const notCompleted = habits.filter(
      (h) => !h.completedDates.includes(dateStr)
    );
    return { completed, notCompleted };
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setIsDayViewOpen(true);
    }
  };

  const navigateDay = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1));
    setSelectedDate(newDate);
  };

  const totalStreak = habits.reduce(
    (acc, curr) => acc + (curr.completedDates.includes(today) ? 1 : 0),
    0
  );

  const completionRate =
    habits.length > 0
      ? Math.round(
          (habits.filter((h) => h.completedDates.includes(today)).length /
            habits.length) *
            100
        )
      : 0;

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-foreground">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <main className="lg:col-span-8 space-y-8">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Good Morning, Mohamed
              </h1>
              <p className="text-muted-foreground">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-950/30 px-4 py-2 rounded-full border border-orange-100 dark:border-orange-900/50 w-fit">
                <Flame className="h-5 w-5 text-primary fill-primary" />
                <span className="font-bold text-primary">
                  {totalStreak} Habits Done Today
                </span>
              </div>
              <ModeToggle />
            </div>
          </header>

          {/* Habits Grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {habits.map((habit) => {
              const isCompleted = habit.completedDates.includes(today);
              const IconComponent =
                ICONS.find((i) => i.name === habit.icon)?.icon || Book;

              return (
                <div
                  key={habit.id}
                  className={cn(
                    "group relative flex items-center gap-4 p-4 rounded-xl border transition-all",
                    isCompleted
                      ? "bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/30"
                      : "bg-card border-border hover:border-primary/30"
                  )}
                >
                  {/* Check Button */}
                  <button
                    onClick={() => toggleHabit(habit.id, today)}
                    className={cn(
                      "h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-90",
                      isCompleted
                        ? "bg-emerald-500 text-white"
                        : "border-2 border-muted-foreground/30 text-transparent hover:border-primary hover:text-primary"
                    )}
                  >
                    <Check className="h-5 w-5" />
                  </button>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3
                        className={cn(
                          "font-medium truncate",
                          isCompleted && "text-muted-foreground line-through"
                        )}
                      >
                        {habit.name}
                      </h3>
                      {habit.notes && habit.notes[today] && (
                        <StickyNote className="h-3.5 w-3.5 text-primary shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div
                        className={cn(
                          "flex items-center gap-1 text-xs",
                          isCompleted
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-muted-foreground"
                        )}
                      >
                        <Flame className="h-3 w-3" />
                        <span>{habit.streak} days</span>
                      </div>
                    </div>
                  </div>

                  {/* Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem
                        onClick={() => handleOpenNoteDialog(habit.id)}
                        className="cursor-pointer"
                      >
                        <StickyNote className="mr-2 h-4 w-4" />
                        Add Note
                      </DropdownMenuItem>
                      <Link href={`/habit/${habit.id}`}>
                        <DropdownMenuItem className="cursor-pointer">
                          <Grid3X3 className="mr-2 h-4 w-4" />
                          View Grid
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem
                        onClick={() => deleteHabit(habit.id)}
                        className="text-rose-500 focus:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              );
            })}

            {/* Add New Habit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <button className="flex flex-col items-center justify-center p-6 h-full min-h-[100px] rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:border-primary/50 hover:text-primary hover:bg-orange-50/50 dark:hover:bg-orange-950/20 transition-all gap-2 group">
                  <div className="h-10 w-10 rounded-full bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-zinc-800 group-hover:shadow-sm transition-colors">
                    <Plus className="h-5 w-5" />
                  </div>
                  <span className="font-medium text-sm">Create New Habit</span>
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] backdrop-blur-sm bg-white/95 dark:bg-zinc-950/95">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    Create New Habit
                  </DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  {/* Name Input */}
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="sr-only">
                      Habit Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Habit Name"
                      className="text-lg font-bold border-0 border-b-2 border-zinc-200 dark:border-zinc-800 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-zinc-300 dark:placeholder:text-zinc-700"
                      value={newHabit.name}
                      onChange={(e) =>
                        setNewHabit({ ...newHabit, name: e.target.value })
                      }
                    />
                  </div>

                  {/* Icon Picker */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-muted-foreground">
                      Icon
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {ICONS.map((item) => (
                        <button
                          key={item.name}
                          onClick={() =>
                            setNewHabit({ ...newHabit, icon: item.name })
                          }
                          className={cn(
                            "flex items-center justify-center p-3 rounded-lg border transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900",
                            newHabit.icon === item.name
                              ? "border-primary bg-orange-50 dark:bg-orange-950/30 text-primary"
                              : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                          )}
                        >
                          <item.icon className="h-5 w-5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-muted-foreground">
                      Color Tag
                    </Label>
                    <div className="flex gap-3">
                      {COLORS.map((color) => (
                        <button
                          key={color.name}
                          onClick={() =>
                            setNewHabit({ ...newHabit, color: color.name })
                          }
                          className={cn(
                            "h-8 w-8 rounded-full transition-all ring-offset-2",
                            color.value,
                            newHabit.color === color.name
                              ? "ring-2 ring-zinc-950 scale-110"
                              : "hover:scale-110"
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Frequency */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-muted-foreground">
                      Frequency
                    </Label>
                    <div className="flex gap-2">
                      {["Daily", "Weekly", "Specific Days"].map((freq) => (
                        <button
                          key={freq}
                          onClick={() =>
                            setNewHabit({
                              ...newHabit,
                              frequency: freq.toLowerCase(),
                            })
                          }
                          className={cn(
                            "flex-1 px-3 py-2 text-sm font-medium rounded-md border transition-all",
                            newHabit.frequency === freq.toLowerCase()
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                          )}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    onClick={handleCreateHabit}
                    className="w-full bg-primary hover:bg-primary/90 text-lg h-12"
                  >
                    Start Habit
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Weekly Goal Widget */}
          <Card className="border-border shadow-sm overflow-hidden bg-card">
            <div className="p-6 flex flex-col items-center text-center space-y-4">
              <h3 className="font-semibold text-foreground">
                Today's Progress
              </h3>

              {/* Circular Progress */}
              <div className="relative h-32 w-32">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  {/* Background Circle */}
                  <circle
                    className="text-zinc-100 dark:text-zinc-800"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="50"
                    cy="50"
                  />
                  {/* Progress Circle */}
                  <circle
                    className="text-primary transition-all duration-1000 ease-out"
                    strokeWidth="8"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 * (1 - completionRate / 100)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="50"
                    cy="50"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">
                    {completionRate}%
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                You&apos;re doing great! Keep the momentum going.
              </p>
            </div>
          </Card>

          {/* Calendar Heatmap Widget */}
          <Card className="border-border shadow-sm bg-card">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Activity</h3>
                <span className="text-xs text-muted-foreground">
                  Last 30 Days
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 28 }).map((_, i) => {
                  // Calculate activity based on real data
                  const date = new Date();
                  date.setDate(date.getDate() - (27 - i));
                  const dateStr = date.toISOString().split("T")[0];

                  const completedCount = habits.filter((h) =>
                    h.completedDates.includes(dateStr)
                  ).length;
                  const totalHabits = habits.length;
                  const intensity =
                    totalHabits > 0 ? completedCount / totalHabits : 0;

                  let bgClass = "bg-zinc-100 dark:bg-zinc-800";
                  if (intensity > 0.8) bgClass = "bg-primary";
                  else if (intensity > 0.5) bgClass = "bg-primary/60";
                  else if (intensity > 0.2) bgClass = "bg-primary/30";

                  return (
                    <div
                      key={i}
                      className={cn(
                        "aspect-square rounded-sm transition-opacity hover:opacity-80",
                        bgClass
                      )}
                      title={`${dateStr}: ${completedCount} completed`}
                    />
                  );
                })}
              </div>

              <Link href="/analytics" className="block">
                <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-semibold">
                  View Full Analytics <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              {/* Calendar Day Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full gap-2">
                    <CalendarDays className="h-4 w-4" />
                    Browse by Date
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    required
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </Card>
        </aside>
      </div>

      {/* Day View Dialog */}
      <Dialog open={isDayViewOpen} onOpenChange={setIsDayViewOpen}>
        <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto p-0 gap-0 bg-background border-border">
          {/* Close Button */}
          <button
            onClick={() => setIsDayViewOpen(false)}
            className="absolute right-4 top-4 z-20 rounded-full p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>

          <DialogHeader className="p-6 pb-4 border-b border-border sticky top-0 z-10 bg-background">
            <DialogTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateDay("prev")}
                  className="h-8 w-8 rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-base font-semibold">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateDay("next")}
                  className="h-8 w-8 rounded-full"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </DialogTitle>

            {/* Daily Progress */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-medium">
                  Daily Progress
                </span>
                <span className="font-bold text-primary">
                  {habits.length > 0
                    ? Math.round(
                        (getHabitsForDate(selectedDateStr).completed.length /
                          habits.length) *
                          100
                      )
                    : 0}
                  %
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
                  style={{
                    width: `${
                      habits.length > 0
                        ? (getHabitsForDate(selectedDateStr).completed.length /
                            habits.length) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </DialogHeader>

          <div className="p-6 space-y-8">
            {/* Completed Habits */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <Check className="h-3 w-3" />
                Completed ({getHabitsForDate(selectedDateStr).completed.length})
              </h3>
              {getHabitsForDate(selectedDateStr).completed.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-border rounded-xl bg-muted/30">
                  <p className="text-sm text-muted-foreground">
                    No habits completed yet
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {getHabitsForDate(selectedDateStr).completed.map((habit) => {
                    const IconComponent =
                      ICONS.find((i) => i.name === habit.icon)?.icon || Book;
                    const hasNote = habit.notes?.[selectedDateStr];
                    return (
                      <div
                        key={habit.id}
                        className="group p-4 rounded-xl bg-card border border-border shadow-sm"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0">
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-foreground truncate">
                                {habit.name}
                              </span>
                              <button
                                onClick={() =>
                                  toggleHabit(habit.id, selectedDateStr)
                                }
                                className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-white hover:bg-emerald-600 transition-colors"
                              >
                                <Check className="h-4 w-4 stroke-[3px]" />
                              </button>
                            </div>
                            {hasNote && (
                              <div className="mt-3 p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground border border-border">
                                <div className="flex items-start gap-2">
                                  <StickyNote className="h-3.5 w-3.5 mt-0.5 text-primary shrink-0" />
                                  <span className="leading-relaxed">
                                    {habit.notes[selectedDateStr]}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Not Completed Habits */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                Pending ({getHabitsForDate(selectedDateStr).notCompleted.length}
                )
              </h3>
              {getHabitsForDate(selectedDateStr).notCompleted.length === 0 ? (
                <div className="text-center py-8 rounded-xl bg-emerald-50/50 dark:bg-emerald-900/10">
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                    🎉 All habits completed!
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {getHabitsForDate(selectedDateStr).notCompleted.map(
                    (habit) => {
                      const IconComponent =
                        ICONS.find((i) => i.name === habit.icon)?.icon || Book;
                      const hasNote = habit.notes?.[selectedDateStr];
                      return (
                        <div
                          key={habit.id}
                          className="p-4 rounded-xl bg-muted/30 border border-border opacity-75"
                        >
                          <div className="flex items-start gap-4">
                            <div className="p-2.5 rounded-xl bg-muted text-muted-foreground shrink-0">
                              <IconComponent className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-medium text-muted-foreground truncate">
                                  {habit.name}
                                </span>
                                <button
                                  onClick={() =>
                                    toggleHabit(habit.id, selectedDateStr)
                                  }
                                  className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                              </div>
                              {hasNote && (
                                <div className="mt-3 p-3 rounded-lg bg-background text-sm text-muted-foreground border border-border">
                                  <div className="flex items-start gap-2">
                                    <StickyNote className="h-3.5 w-3.5 mt-0.5 text-primary shrink-0" />
                                    <span className="leading-relaxed">
                                      {habit.notes[selectedDateStr]}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Note Dialog */}
      <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Note for Today</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="note">Note</Label>
              <Textarea
                id="note"
                placeholder="How did it go today?"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsNoteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveNote}>Save Note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
