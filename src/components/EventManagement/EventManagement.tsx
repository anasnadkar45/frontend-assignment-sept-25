"use client";
import React, { useEffect, useState } from 'react';
import EventCalendar from './EventCalendar';
import { Skeleton } from '../ui/skeleton';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';

interface Props {
  year: number;
  month: number;
  day: number;
}

const EventManagement: React.FC<Props> = ({ year, month, day }) => {
  const [loading, setLoading] = useState(true);
  const [activeMonth, setActiveMonth] = useState<number>(month);
  const [activeYear, setActiveYear] = useState<number>(year);

  const router = useRouter();

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleNextMonth = () => {
    let newMonth = activeMonth + 1;
    let newYear = activeYear;
    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    }
    setActiveMonth(newMonth);
    setActiveYear(newYear);
    router.push(`/${newYear}/${newMonth}/1`);
  };

  const handlePrevMonth = () => {
    let newMonth = activeMonth - 1;
    let newYear = activeYear;
    if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    }
    setActiveMonth(newMonth);
    setActiveYear(newYear);
    router.push(`/${newYear}/${newMonth}/1`);
  };

  return (
    <div>
      {loading ? (
        <div className='space-y-2 p-4'>
          <Skeleton className='w-[250px] h-14' />
          <div className='grid grid-cols-7 gap-4'>
            {Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className='h-14' />
            ))}
          </div>
          <div className='grid grid-cols-7'>
            {Array.from({ length: 35 }).map((_, i) => (
              <Skeleton key={i} className='h-26 rounded-none border' />
            ))}
          </div>
        </div>
      ) : (
        <div className='p-4'>
          <div className="flex justify-start items-center mb-2 gap-6">
            <Button
              onClick={handlePrevMonth}
              size={"icon"}
              variant={'secondary'}
            >
              ◀
            </Button>
            <h2 className="text-xl font-semibold">
              {new Date(activeYear, activeMonth - 1).toLocaleString("default", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            <Button
              onClick={handleNextMonth}
              size={"icon"}  
              variant={'secondary'}          >
              ▶
            </Button>
          </div>
          <EventCalendar year={activeYear} month={activeMonth} day={day} />
        </div>
      )}
    </div>
  );
};

export default EventManagement;
