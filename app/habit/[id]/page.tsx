"use client";

import { useState, useEffect, use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Flame,
  Book,
  Dumbbell,
  Droplets,
  Code,
  Music,
  Moon,
  Sun,
  Briefcase,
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

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function HabitDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { habits, toggleHabit } = useHabitStore();
  const [isMounted, setIsMounted] = useState(false);

  const [startDate, setStartDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(1);
    return date;
  });
  const [endDate, setEndDate] = useState<Date>(() => new Date());

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const habit = habits.find((h) => h.id === id);

  if (!isMounted) return null;

  if (!habit) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-foreground flex items-center justify-center">
        <Card className="border-border max-w-md w-full">
          <CardContent className="p-12 text-center space-y-4">
            <p className="text-muted-foreground">Habit not found</p>
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const IconComponent = ICONS.find((i) => i.name === habit.icon)?.icon || Book;

  const getDatesInRange = () => {
    const dates: Date[] = [];
    const current = new Date(startDate);
    current.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    while (current <= end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const allDates = getDatesInRange();
  const completedInPeriod = allDates.filter((date) =>
    habit.completedDates.includes(formatDate(date))
  ).length;
  const completionRate =
    allDates.length > 0
      ? Math.round((completedInPeriod / allDates.length) * 100)
      : 0;

  const todayStr = formatDate(new Date());

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-foreground">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-primary">
                <IconComponent className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  {habit.name}
                </h1>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Flame className="h-3 w-3 text-primary" />
                  <span>{habit.streak} day streak</span>
                </div>
              </div>
            </div>
          </div>
          <ModeToggle />
        </header>

        {/* Stats & Date Range */}
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Date Pickers */}
              <div className="flex items-center gap-2 flex-wrap">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2 h-9">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {startDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={(date) => date && setStartDate(date)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <span className="text-muted-foreground text-sm">→</span>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2 h-9">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {endDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={(date) => date && setEndDate(date)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">
                    {completedInPeriod}
                  </p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">
                    {completionRate}%
                  </p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Simple Grid View */}
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex flex-wrap gap-1.5">
              {allDates.map((date) => {
                const dateStr = formatDate(date);
                const isCompleted = habit.completedDates.includes(dateStr);
                const isToday = todayStr === dateStr;
                const isFirstOfMonth = date.getDate() === 1;

                return (
                  <div key={dateStr} className="relative">
                    {/* Month label */}
                    {isFirstOfMonth && (
                      <div className="absolute -top-5 left-0 text-[10px] font-medium text-muted-foreground">
                        {MONTHS[date.getMonth()]}
                      </div>
                    )}
                    <button
                      onClick={() => toggleHabit(habit.id, dateStr)}
                      className={cn(
                        "h-9 w-9 rounded-md flex items-center justify-center text-xs font-medium transition-all",
                        isCompleted
                          ? "bg-emerald-500 text-white hover:bg-emerald-600"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted",
                        isToday &&
                          !isCompleted &&
                          "ring-2 ring-primary ring-offset-2 ring-offset-background"
                      )}
                      title={date.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    >
                      {date.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-muted/50 flex items-center justify-center text-[8px] font-medium">
              1
            </div>
            <span>Not Done</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-emerald-500 flex items-center justify-center text-[8px] font-medium text-white">
              1
            </div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-muted/50 ring-2 ring-primary ring-offset-1 ring-offset-background" />
            <span>Today</span>
          </div>
        </div>
      </div>
    </div>
  );
}
