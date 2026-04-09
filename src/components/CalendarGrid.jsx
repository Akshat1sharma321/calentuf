import React from 'react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function CalendarGrid({ 
  currentDate, 
  calendarDays, 
  getDayProps, 
  onDateClick 
}) {
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  return (
    <div className="flex-1 px-2 lg:px-8">
      <div className="grid grid-cols-7 gap-y-6 text-center text-xs lg:text-sm font-bold text-gray-400 mb-6">
        {weekDays.map(day => (
          <div key={day} className={cn("tracking-widest", day === 'SAT' || day === 'SUN' ? 'text-blue-500' : '')}>
            {day}
          </div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, staggerChildren: 0.05 }}
        className="grid grid-cols-7 gap-y-2 lg:gap-y-4 text-center text-sm lg:text-base font-semibold"
      >
        {calendarDays.map((dayObj, i) => {
          const { day, isCurrentMonth, isSelectedStart, isSelectedEnd, isBetween, isToday } = getDayProps(dayObj);
          
          return (
            <motion.div 
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.01 }}
              className="relative py-2 flex justify-center items-center group cursor-pointer"
              onClick={() => onDateClick(day)}
            >
              <div
                className={cn(
                  "absolute inset-0 z-0 h-full w-full",
                  isBetween ? "bg-blue-100 dark:bg-blue-900/40" : "",
                  isSelectedStart ? "rounded-l-full bg-blue-100 dark:bg-blue-900/40" : "",
                  isSelectedEnd ? "rounded-r-full bg-blue-100 dark:bg-blue-900/40" : "",
                  isSelectedStart && isSelectedEnd ? "rounded-full" : ""
                )}
              />
              <div 
                className={cn(
                  "relative z-10 w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-full transition-all duration-200",
                  !isCurrentMonth ? "text-gray-300 dark:text-gray-600 font-medium" : "text-gray-700 dark:text-gray-200",
                  isToday && !isSelectedStart && !isSelectedEnd ? "border-2 border-blue-500 text-blue-500" : "",
                  (isSelectedStart || isSelectedEnd) ? "bg-blue-500 text-white shadow-lg scale-110" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                {format(day, 'd')}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
