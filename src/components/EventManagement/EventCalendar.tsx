"use client";

import { getDaysInMonth, startOfMonth, getDay } from "date-fns";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { EventDialog } from "./EventDialog";
import useAuth from "@/hooks/useAuth";

const DaysOfWeek: string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface Event {
  id: number;
  title: string;
  day: number;
  month: number;
  year: number;
  user: string;
  startTime: string;
  endTime: string;
  tags: string[];
}

interface EventCalendarProps {
  year: number;
  month: number;
  day: number;
}

export const EventCalendar: React.FC<EventCalendarProps> = ({ year, month, day }) => {
  const [dates, setDates] = useState<number[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [activeMonth, setActiveMonth] = useState<number>(month);
  const [activeYear, setActiveYear] = useState<number>(year);
  const [startWeekDay, setStartWeekDay] = useState<number>(0);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const { user } = useAuth();

  // Load events from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("events");
    if (saved) setEvents(JSON.parse(saved));
  }, []);

  // Prepare dates for the month
  useEffect(() => {
    const date = new Date(activeYear, activeMonth - 1, day);
    const dim = getDaysInMonth(date);
    const swd = getDay(startOfMonth(date));
    setStartWeekDay(swd);
    setDates(Array.from({ length: dim }, (_, i) => i + 1));
  }, [activeMonth, activeYear]);

  const isToday = (d: number) => {
    const today = new Date();
    return (
      today.getDate() === d &&
      today.getMonth() + 1 === activeMonth &&
      today.getFullYear() === activeYear
    );
  };

  // Save events to localStorage
  const saveEvents = (updated: Event[]) => {
    setEvents(updated);
    localStorage.setItem("events", JSON.stringify(updated));
  };

  // Add new event
  const handleAddEvent = (eventData: Omit<Event, "id" | "day" | "month" | "year" | "user">) => {
    if (!selectedDate) return;
    const newEvent: Event = {
      id: Date.now(),
      title: eventData.title,
      day: selectedDate,
      month: activeMonth,
      year: activeYear,
      user: user?.email || "",
      startTime: eventData.startTime,
      endTime: eventData.endTime,
      tags: eventData.tags,
    };
    saveEvents([...events, newEvent]);
    setSelectedDate(null);
  };

  // Update event
  const handleUpdateEvent = (id: number, updatedData: Partial<Event>) => {
    const updated = events.map(e => (e.id === id ? { ...e, ...updatedData } : e));
    saveEvents(updated);
    setSelectedEvent(null);
  };

  // Delete event
  const handleDeleteEvent = (id: number) => {
    const updated = events.filter(e => e.id !== id);
    saveEvents(updated);
    setSelectedEvent(null);
    setSelectedDate(null);
  };

  return (
    <div className="w-full">
      {/* Week Days */}
      <div className="grid grid-cols-7 text-center font-semibold text-muted-foreground mb-2">
        {DaysOfWeek.map((day) => (
          <div key={day} className="py-4 border bg-secondary dark:bg-card">{day}</div>
        ))}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 text-center">
        {Array.from({ length: startWeekDay }).map((_, i) => (
          <div key={`empty-${i}`} className="border" />
        ))}
        {dates.map((date) => (
          <div
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`cursor-pointer border min-h-26 flex flex-col items-center justify-start hover:bg-card transition relative ${isToday(date) ? "bg-secondary dark:bg-card font-bold" : ""}`}
          >
            <span className="text-xs">{date}</span>
            <div className="flex flex-col gap-1 mt-1 w-full items-center">
              {events
                .filter(e => e.day === date && e.month === activeMonth && e.year === activeYear)
                .map(event => event.user === user?.email && (
                  <Button
                    key={event.id}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedEvent(event)
                      setSelectedDate(null);
                    }}
                    className="w-full truncate text-xs px-2 py-1 bg-green-200 dark:bg-green-400 hover:bg-green-300 dark:hover:bg-green-500 dark:text-background hover:cursor-pointer transition-all duration-300"
                  >
                    {event.title}
                  </Button>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add Event */}
      {selectedDate && !selectedEvent && (
        <EventDialog
          title={`Add Event for ${selectedDate} ${new Date(activeYear, activeMonth - 1).toLocaleString("default", { month: "long" })}`}
          onSubmit={handleAddEvent}
          onClose={() => { setSelectedDate(null) }}
        />
      )}

      {/* Edit Event */}
      {selectedEvent && (
        <EventDialog
          event={selectedEvent}
          title="Edit Event"
          onSubmit={(data) => handleUpdateEvent(selectedEvent.id, data)}
          onDelete={() => handleDeleteEvent(selectedEvent.id)}
          onClose={() => {
            setSelectedEvent(null)
            setSelectedDate(null)
          }}
        />
      )}
    </div>
  );
};

export default EventCalendar;
