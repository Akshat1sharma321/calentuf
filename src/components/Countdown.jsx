import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, isPast } from 'date-fns';

export function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });

  useEffect(() => {
    if (!targetDate) return;

    const calculate = () => {
      // If the target date is in the past (using beginning of day to avoid negative hours)
      // Actually, targetDate is usually 00:00:00 of that day, so "now" is past it by some hours.
      // We want to countdown to the *start* of the target day.
      const now = new Date();
      if (now > targetDate) {
         // It's either today or in the past
         setTimeLeft({ days: 0, hours: 0, mins: 0 });
         return;
      }
      
      setTimeLeft({
        days: differenceInDays(targetDate, now),
        hours: differenceInHours(targetDate, now) % 24,
        mins: differenceInMinutes(targetDate, now) % 60
      });
    };

    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!targetDate) return null;
  // Don't show if event passed
  if (timeLeft.days <= 0 && timeLeft.hours <= 0 && timeLeft.mins <= 0) return null;

  return (
    <div className="mt-6 py-4 px-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50">
      <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2">Time Until Selected Event</p>
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-100 leading-none">{timeLeft.days}</span>
          <span className="text-[9px] text-gray-500 font-bold uppercase mt-1">Days</span>
        </div>
        <div className="text-xl font-bold text-gray-300 dark:text-gray-700">:</div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-100 leading-none">{timeLeft.hours}</span>
          <span className="text-[9px] text-gray-500 font-bold uppercase mt-1">Hours</span>
        </div>
        <div className="text-xl font-bold text-gray-300 dark:text-gray-700">:</div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-100 leading-none">{timeLeft.mins}</span>
          <span className="text-[9px] text-gray-500 font-bold uppercase mt-1">Mins</span>
        </div>
      </div>
    </div>
  );
}
