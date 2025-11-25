"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Flame, Trophy, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useHabitStore } from "@/lib/store";
import { ModeToggle } from "@/components/mode-toggle";

export default function AnalyticsPage() {
  const { habits } = useHabitStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const daysInCurrentMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();

  // Calculate Stats
  const totalStreak = habits.reduce((acc, curr) => acc + curr.streak, 0);

  const todayStr = today.toISOString().split("T")[0];
  const totalHabitsToday = habits.length;
  const completedToday = habits.filter((h) =>
    h.completedDates.includes(todayStr)
  ).length;
  const completionRate =
    totalHabitsToday > 0
      ? Math.round((completedToday / totalHabitsToday) * 100)
      : 0;

  // Calculate total habits done this month
  let totalDoneMonth = 0;
  habits.forEach((habit) => {
    habit.completedDates.forEach((date) => {
      if (
        date.startsWith(
          `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`
        )
      ) {
        totalDoneMonth++;
      }
    });
  });

  // Generate Chart Data (Last 30 Days)
  const chartData = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const dateStr = d.toISOString().split("T")[0];
    const dayLabel = d.getDate().toString();

    const completedCount = habits.filter((h) =>
      h.completedDates.includes(dateStr)
    ).length;

    return { day: dayLabel, completed: completedCount };
  });

  // Generate Calendar Data
  const calendarData = Array.from({ length: daysInCurrentMonth }, (_, i) => {
    const day = i + 1;
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;

    const completedCount = habits.filter((h) =>
      h.completedDates.includes(dateStr)
    ).length;
    const totalHabits = habits.length;

    let type = "missed";
    if (totalHabits > 0) {
      const ratio = completedCount / totalHabits;
      if (ratio === 1) type = "full";
      else if (ratio > 0) type = "partial";
    }

    return { day, type };
  });

  // Calculate offset for the first day of the month
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-foreground">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Analytics & Stats
              </h1>
              <p className="text-muted-foreground">
                Visualize your progress and consistency.
              </p>
            </div>
          </div>
          <ModeToggle />
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Highlight Card 1: Total Streak */}
          <Card className="border-border shadow-sm bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Total Streak Days
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Flame className="h-8 w-8 text-primary fill-primary" />
                <span className="text-4xl font-bold font-mono text-foreground">
                  {totalStreak}
                </span>
                <span className="text-sm text-muted-foreground self-end mb-1">
                  days
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Highlight Card 2: Completion Rate Today */}
          <Card className="border-border shadow-sm bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Today&apos;s Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Trophy className="h-8 w-8 text-success" />
                <span className="text-4xl font-bold font-mono text-foreground">
                  {completionRate}%
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Highlight Card 3: Total Habits */}
          <Card className="border-border shadow-sm bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Total Habits Done
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-8 w-8 text-primary" />
                <span className="text-4xl font-bold font-mono text-foreground">
                  {totalDoneMonth}
                </span>
                <span className="text-sm text-muted-foreground self-end mb-1">
                  this month
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Main Chart */}
          <Card className="md:col-span-2 border-border shadow-sm bg-card min-h-[300px] md:min-h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Last 30 Days Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-[250px] md:min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="colorCompleted"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--primary)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--primary)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border)"
                  />
                  <XAxis
                    dataKey="day"
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                    }}
                    itemStyle={{ color: "var(--foreground)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    stroke="var(--primary)"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorCompleted)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Calendar View */}
          <Card className="md:col-span-1 border-border shadow-sm bg-card flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {today.toLocaleString("default", { month: "long" })}{" "}
                {currentYear}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="grid grid-cols-7 gap-2 text-center mb-2">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                  <div
                    key={i}
                    className="text-xs font-medium text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {/* Empty days for offset */}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square"></div>
                ))}

                {calendarData.map((d) => (
                  <div
                    key={d.day}
                    className={cn(
                      "aspect-square rounded-md flex items-center justify-center text-sm font-medium transition-all",
                      d.type === "full" &&
                        "bg-emerald-500 text-white shadow-sm",
                      d.type === "partial" &&
                        "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
                      d.type === "missed" &&
                        "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600"
                    )}
                  >
                    {d.day}
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
                  <span>100% Completed</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-3 h-3 rounded-sm bg-emerald-100 dark:bg-emerald-900/30"></div>
                  <span>Partial</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-3 h-3 rounded-sm bg-zinc-100 dark:bg-zinc-800"></div>
                  <span>Missed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
