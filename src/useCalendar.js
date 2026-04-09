import { useState } from 'react';
import { 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isWithinInterval,
  isBefore
} from 'date-fns';

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDateWeekly = startOfWeek(monthStart);
  const endDateWeekly = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDateWeekly,
    end: endDateWeekly,
  });

  const onDateClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const getDayProps = (day) => {
    const isCurrentMonth = isSameMonth(day, monthStart);
    const isSelectedStart = startDate && isSameDay(day, startDate);
    const isSelectedEnd = endDate && isSameDay(day, endDate);
    
    let isBetween = false;
    if (startDate && endDate) {
      isBetween = isWithinInterval(day, { start: startDate, end: endDate });
    }

    return {
      day,
      isCurrentMonth,
      isSelectedStart,
      isSelectedEnd,
      isBetween,
      isToday: isSameDay(day, new Date())
    };
  };

  return {
    currentDate,
    nextMonth,
    prevMonth,
    calendarDays,
    getDayProps,
    onDateClick,
    startDate,
    endDate,
    setStartDate,
    setEndDate
  };
}
