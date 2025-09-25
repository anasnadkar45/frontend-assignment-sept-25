"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState, FormEvent } from "react";
import { Textarea } from "../ui/textarea";

interface EventProps {
  id?: number;
  title: string;
  day?: number;
  month?: number;
  year?: number;
  user?: string;
  startTime: string;
  endTime: string;
  tags: string[];
}

interface EventDialogProps {
  event?: EventProps;
  title: string;
  onSubmit: (data: Omit<EventProps, "id" | "day" | "month" | "year" | "user">) => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function EventDialog({ event, title, onSubmit, onDelete, onClose }: EventDialogProps) {
  const pad = (n: number) => String(n).padStart(2, "0");

  const today = new Date();
  const start = `${pad(today.getHours())}:${pad(today.getMinutes())}`;

  // add 30 mins for end time
  const endDate = new Date(today.getTime() + 30 * 60 * 1000);
  const end = `${pad(endDate.getHours())}:${pad(endDate.getMinutes())}`;

  const [eventData, setEventData] = useState<Omit<EventProps, "id" | "day" | "month" | "year" | "user">>({
    title: event?.title || "",
    startTime: event?.startTime || start,
    endTime: event?.endTime || end,
    tags: event?.tags || [],
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!eventData.title.trim()) return;
    onSubmit(eventData);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Textarea
            value={eventData.title}
            onChange={(e) => setEventData({ ...eventData, title: e.target.value })}
            placeholder="Task title..."
          />
          <Input
            type="time"
            value={eventData.startTime}
            onChange={(e) => setEventData({ ...eventData, startTime: e.target.value })}
          />
          <Input
            type="time"
            value={eventData.endTime}
            onChange={(e) => setEventData({ ...eventData, endTime: e.target.value })}
          />
          {/* simple comma separated tags */}
          <Input
            type="text"
            placeholder="Tags (comma separated)"
            value={eventData.tags.join(", ")}
            onChange={(e) => setEventData({ ...eventData, tags: e.target.value.split(",").map(t => t.trim()) })}
          />

          <DialogFooter className="flex justify-between gap-2">
            {onDelete && (
              <Button type="button" variant="destructive" onClick={onDelete}>
                Delete
              </Button>
            )}
            <div className="flex gap-2 ml-auto">
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save</Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
